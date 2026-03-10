import pandas as pd
import glob

files = glob.glob("과거_판매가격*.csv")

cols = [
"번호","지역","상호","주소","기간",
"상표","셀프여부",
"고급휘발유","휘발유","경유","실내등유"
]

all_data = []

for f in files:

    print("읽는중:", f)

    df = pd.read_csv(
        f,
        encoding="cp949",
        skiprows=2,
        names=cols
    )

    # 시도만 추출
    df["지역"] = df["지역"].str.split().str[0]

    # 기간 처리
    df["년도"] = df["기간"].str.extract(r'(\d{4})')
    df["월"] = df["기간"].str.extract(r'년\s*(\d{1,2})월')

    df["월"] = df["월"].astype(int)

    all_data.append(df)

data = pd.concat(all_data)

result = data.groupby(["지역","년도","월"]).agg({

"경유":"mean",
"휘발유":"mean",
"고급휘발유":"mean",
"실내등유":"mean"

}).reset_index()

result = result.round(2)

result.to_csv("oil_history.csv", index=False, encoding="utf-8-sig")

print("완료 → oil_history.csv 생성")