from pathlib import Path

import cv2
from PIL import Image


ROOT = Path(r"D:\igem\实验\9.24酵母菌包裹")
OUT = Path(r"D:\igem\.codex-analysis\924")
OUT.mkdir(parents=True, exist_ok=True)


def label_frame(frame, label):
    canvas = frame.copy()
    cv2.rectangle(canvas, (0, 0), (canvas.shape[1], 48), (0, 0, 0), -1)
    cv2.putText(
        canvas,
        label,
        (12, 33),
        cv2.FONT_HERSHEY_SIMPLEX,
        0.8,
        (255, 255, 255),
        2,
        cv2.LINE_AA,
    )
    return canvas


def extract_video(path, output_stem):
    capture = cv2.VideoCapture(str(path))
    frames = int(capture.get(cv2.CAP_PROP_FRAME_COUNT))
    fps = float(capture.get(cv2.CAP_PROP_FPS))
    width = int(capture.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(capture.get(cv2.CAP_PROP_FRAME_HEIGHT))
    duration = frames / fps if fps else 0
    fractions = [0.00, 0.20, 0.40, 0.60, 0.80, 0.98]
    images = []
    for fraction in fractions:
        index = min(max(round((frames - 1) * fraction), 0), max(frames - 1, 0))
        capture.set(cv2.CAP_PROP_POS_FRAMES, index)
        ok, frame = capture.read()
        if not ok:
            continue
        time_s = index / fps if fps else 0
        images.append(label_frame(frame, f"{time_s:.2f} s ({fraction:.0%})"))
    capture.release()
    if images:
        target_width = 640
        resized = []
        for image in images:
            scale = target_width / image.shape[1]
            resized.append(cv2.resize(image, (target_width, round(image.shape[0] * scale))))
        rows = []
        for i in range(0, len(resized), 2):
            row = resized[i : i + 2]
            if len(row) == 1:
                row.append(255 * row[0][:, :].copy())
            rows.append(cv2.hconcat(row))
        sheet = cv2.vconcat(rows)
        cv2.imwrite(str(OUT / f"{output_stem}_contact.png"), sheet)
    return f"{path.name}\t{width}x{height}\t{fps:.3f} fps\t{frames} frames\t{duration:.3f} s"


video_lines = []
video_names = {
    "微球生成视频.mp4": "bead_generation",
    "OD600 0.256 稀释四倍.mp4": "diluted_4x",
    "OD600 0.256 未稀释-初始接收.avi": "undiluted_initial",
    "OD600 0.256 未稀释-接收40min.avi": "undiluted_40min",
}
for filename, output_stem in video_names.items():
    video_lines.append(extract_video(ROOT / filename, output_stem))

for tif in ROOT.rglob("*.tif"):
    with Image.open(tif) as image:
        image.convert("RGB").save(OUT / f"{tif.stem}.png")

(OUT / "video_metadata.txt").write_text("\n".join(video_lines), encoding="utf-8")
print("\n".join(video_lines))
