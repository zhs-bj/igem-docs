from pathlib import Path
import cv2

folder = Path(__file__).parent
video = cv2.VideoCapture(str(folder / "promotion video.mp4"))
for second in [10, 15, 32, 50, 58, 96, 104, 110]:
    video.set(cv2.CAP_PROP_POS_MSEC, second * 1000)
    ok, frame = video.read()
    if ok:
        cv2.imwrite(str(folder / f"reference-{second}.jpg"), frame)
video.release()
