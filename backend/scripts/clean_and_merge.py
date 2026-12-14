import json
import os
import pandas as pd

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))
DATA_DIR = os.path.join(BASE_DIR, "data")
DOCS_DIR = os.path.join(BASE_DIR, "docs")
os.makedirs(DOCS_DIR, exist_ok=True)


def assign_grade(row):
    if row["enrolment_status"] == "Withdrawn":
        return "W"
    if pd.isna(row["marks"]) or row["result_status"] == "Missing":
        return "I"
    m = float(row["marks"])
    if m >= 80: return "A"
    if m >= 65: return "B"
    if m >= 50: return "C"
    if m >= 40: return "D"
    return "F"


def main():
    enrol = pd.read_csv(os.path.join(DATA_DIR, "raw_enrolment.csv"))
    att = pd.read_csv(os.path.join(DATA_DIR, "raw_attendance.csv"))
    res = pd.read_csv(os.path.join(DATA_DIR, "raw_results.csv"))

    df = enrol.merge(att[["enrolment_id", "total_classes", "attended_classes", "attendance_pct"]], on="enrolment_id", how="left") \
              .merge(res[["enrolment_id", "marks", "result_status"]], on="enrolment_id", how="left")

    df["is_withdrawn"] = df["enrolment_status"] == "Withdrawn"
    df["is_repeat_attempt"] = df["attempt_no"] > 1
    df["is_missing_result"] = (~df["is_withdrawn"]) & (df["marks"].isna() | (df["result_status"] == "Missing"))
    df["grade"] = df.apply(assign_grade, axis=1)
    df["is_pass"] = df.apply(lambda r: None if r["is_withdrawn"] else (1 if (pd.notna(r["marks"]) and float(r["marks"]) >= 40) else 0), axis=1)

    df.to_csv(os.path.join(DATA_DIR, "cleaned_student_records.csv"), index=False)

    # Export JSON for the Light-Theme Frontend
    records = [{
        "id": r["enrolment_id"], "sid": r["student_id"], "name": r["student_name"],
        "code": r["course_code"], "cname": r["course_name"], "dept": r["department"],
        "term": r["term"], "attNo": int(r["attempt_no"]), "att": float(r["attendance_pct"]),
        "marks": None if pd.isna(r["marks"]) else float(r["marks"]),
        "grade": r["grade"], "pass": None if pd.isna(r["is_pass"]) else int(r["is_pass"]),
        "w": bool(r["is_withdrawn"]), "rep": bool(r["is_repeat_attempt"]), "miss": bool(r["is_missing_result"]),
    } for _, r in df.iterrows()]

    with open(os.path.join(DATA_DIR, "records.json"), "w", encoding="utf-8") as f:
        json.dump(records, f)

    # Generate Data Quality Report + 3-Course Verification
    active = df[~df["is_withdrawn"]]
    overall_pr = round((active["is_pass"].fillna(0).sum() / len(active)) * 100, 2)
    verify_rows = []
    for code in ["CS101", "MATH201", "HR105"]:
        sub = df[df["course_code"] == code]
        elig = sub[~sub["is_withdrawn"]]
        passed = int(elig["is_pass"].fillna(0).sum())
        pr = round((passed / len(elig)) * 100, 2) if len(elig) else 0.0
        verify_rows.append(f"| {code} | {len(sub)} | {int(sub['is_withdrawn'].sum())} | {len(elig)} | {passed} | {pr}% |")

    report = f"""# Data Quality & Edge-Case Report
- **Total Records:** {len(df)} | **Eligible Active:** {len(active)} | **Overall Pass Rate:** {overall_pr}%
- **Withdrawn:** {int(df['is_withdrawn'].sum())} | **Repeat Attempts:** {int(df['is_repeat_attempt'].sum())} | **Missing Results:** {int(df['is_missing_result'].sum())}

## 3-Course Pass Rate Verification
| Course | Enrolled | Withdrawn | Eligible | Passed | Pass Rate |
|---|---:|---:|---:|---:|---:|
{chr(10).join(verify_rows)}
"""
    with open(os.path.join(DOCS_DIR, "data_quality_report.md"), "w", encoding="utf-8") as f:
        f.write(report)

    print("Cleaned data, exported data/records.json, and wrote docs/data_quality_report.md!")


if __name__ == "__main__":
    main()