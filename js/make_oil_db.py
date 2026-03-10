import pandas as pd
import glob

files = glob.glob("*.csv")
data_list = []

for f in files:
    print("읽는중:", f)

    df = pd.read_csv(f, encoding="cp949")

    # 지역: "서울 강남구" -> "서울"
    df["지역"] = df["지역"].astype(str).str.split().str[0]

    # 기간: 20260201 -> 2026-02
    df["기간"] = df["기간"].astype(str)
    df["날짜"] = df["기간"].str[:4] + "-" + df["기간"].str[4:6]

    # 숫자 변환
    for col in ["경유", "휘발유", "고급휘발유", "실내등유"]:
        df[col] = pd.to_numeric(df[col], errors="coerce")

    data_list.append(df)

data = pd.concat(data_list, ignore_index=True)

# 월 + 지역별 평균
result = data.groupby(["날짜", "지역"], as_index=False).agg({
    "경유": "mean",
    "휘발유": "mean",
    "고급휘발유": "mean",
    "실내등유": "mean"
})

result = result.round(1)

# 컬럼명 정리
result = result.rename(columns={
    "실내등유": "등유"
})

# 정렬
result = result.sort_values(["날짜", "지역"]).reset_index(drop=True)

# 저장
result.to_csv("regional_oil_price_final.csv", index=False, encoding="utf-8-sig")

print("완료 → regional_oil_price_final.csv 생성됨")