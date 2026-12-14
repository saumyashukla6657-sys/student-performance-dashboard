import os
import pandas as pd

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))
df = pd.read_csv(os.path.join(BASE_DIR, "data", "cleaned_student_records.csv"))

lines = ["-- Auto-generated INSERT statements for Oracle Live SQL\n"]

# 1. dim_student
for _, r in df[["student_id", "student_name", "program", "cohort_year"]].drop_duplicates("student_id").iterrows():
    name = str(r["student_name"]).replace("'", "''")
    prog = str(r["program"]).replace("'", "''")
    lines.append(f"INSERT INTO dim_student VALUES ('{r['student_id']}', '{name}', '{prog}', {int(r['cohort_year'])});")

# 2. dim_course
for _, r in df[["course_code", "course_name", "department", "credits"]].drop_duplicates("course_code").iterrows():
    cname = str(r["course_name"]).replace("'", "''")
    dept = str(r["department"]).replace("'", "''")
    lines.append(f"INSERT INTO dim_course VALUES ('{r['course_code']}', '{cname}', '{dept}', {int(r['credits'])});")

# 3. dim_term
for term in df["term"].drop_duplicates():
    yr, sem = term.split("-")
    lines.append(f"INSERT INTO dim_term VALUES ('{term}', '{yr}', '{sem}');")

# 4. fact_enrolment_result
for _, r in df.iterrows():
    marks = "NULL" if pd.isna(r["marks"]) else str(float(r["marks"]))
    lines.append(
        f"INSERT INTO fact_enrolment_result (enrolment_id, student_id, course_code, term_id, attempt_no, enrolment_status, total_classes, attended_classes, attendance_pct, marks, result_status) "
        f"VALUES ('{r['enrolment_id']}', '{r['student_id']}', '{r['course_code']}', '{r['term']}', {int(r['attempt_no'])}, '{r['enrolment_status']}', {int(r['total_classes'])}, {int(r['attended_classes'])}, {float(r['attendance_pct'])}, {marks}, '{r['result_status']}');"
    )

lines.append("COMMIT;")
out_path = os.path.join(BASE_DIR, "backend", "sql", "01b_insert_data.sql")
with open(out_path, "w", encoding="utf-8") as f:
    f.write("\n".join(lines))

print(f"Created {out_path} ({len(lines)} statements)")