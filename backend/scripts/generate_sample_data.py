import csv
import os
import random

random.seed(42)

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))
DATA_DIR = os.path.join(BASE_DIR, "data")
os.makedirs(DATA_DIR, exist_ok=True)

COURSES = [
    ("CS101", "Intro to Python Programming", "Computer Science", 4),
    ("CS204", "Database Systems & PL/SQL", "Computer Science", 4),
    ("CS310", "Data Visualization & BI", "Computer Science", 3),
    ("MATH101", "Applied Calculus", "Mathematics", 4),
    ("MATH201", "Probability & Statistics", "Mathematics", 3),
    ("HR105", "Organizational Behavior", "HR & Education", 3),
    ("HR210", "Training & Development", "HR & Education", 3),
    ("EDU102", "Educational Psychology", "HR & Education", 3),
    ("EDU205", "Curriculum Design", "HR & Education", 3),
    ("ENG101", "Academic Writing", "Humanities", 2),
    ("BUS110", "Business Analytics", "Management", 3),
    ("STAT220", "Statistical Modeling", "Mathematics", 4),
]

TERMS = ["2025-Fall", "2026-Spring"]
FIRST_NAMES = ["Aarav", "Ananya", "Rohan", "Priya", "Vikram", "Neha", "Kabir", "Ishita", "Arjun", "Meera", "Siddharth", "Diya"]
LAST_NAMES = ["Sharma", "Verma", "Gupta", "Patel", "Singh", "Mehta", "Nair", "Iyer", "Kapoor", "Joshi", "Rao", "Kulkarni"]

DIFFICULTY = {
    "HR105": 16, "ENG101": 14, "EDU102": 12, "CS310": 10, "HR210": 9, "CS101": 4,
    "BUS110": 2, "EDU205": 0, "CS204": -3, "MATH101": -7, "MATH201": -10, "STAT220": -13,
}

students = [
    (f"STU{1000+i}", f"{random.choice(FIRST_NAMES)} {random.choice(LAST_NAMES)}",
     random.choice(["B.Sc Data Science", "BBA HR Analytics", "B.Ed Learning Tech"]), random.choice([2024, 2025]))
    for i in range(1, 61)
]

enrolments, attendance, results = [], [], []
enrol_id = 1

for term in TERMS:
    for code, cname, dept, credits in COURSES:
        for sid, sname, prog, cyear in random.sample(students, k=random.randint(14, 18)):
            attempt_no, status = 1, "Active"
            r = random.random()
            if r < 0.08:
                status = "Withdrawn"
            elif r < 0.16:
                attempt_no = 2

            eid = f"ENR{enrol_id:04d}"
            enrolments.append([eid, sid, sname, prog, cyear, code, cname, dept, credits, term, attempt_no, status])

            att_pct = round(random.uniform(18, 52) if status == "Withdrawn" else min(100.0, max(35.0, random.uniform(62, 98))), 1)
            attendance.append([eid, sid, code, term, 40, int(round((att_pct / 100.0) * 40)), att_pct])

            if status == "Withdrawn":
                marks, res_status = "", "Withdrawn"
            elif random.random() < 0.06:
                marks, res_status = "", "Missing"
            else:
                raw = 50 + DIFFICULTY[code] + (att_pct - 75) * 0.45 + random.gauss(0, 11) + (5 if attempt_no == 2 else 0)
                marks, res_status = round(min(99.0, max(18.0, raw)), 1), "Published"

            results.append([eid, sid, code, term, attempt_no, marks, res_status])
            enrol_id += 1

for fname, header, rows in [
    ("raw_enrolment.csv", ["enrolment_id","student_id","student_name","program","cohort_year","course_code","course_name","department","credits","term","attempt_no","enrolment_status"], enrolments),
    ("raw_attendance.csv", ["enrolment_id","student_id","course_code","term","total_classes","attended_classes","attendance_pct"], attendance),
    ("raw_results.csv", ["enrolment_id","student_id","course_code","term","attempt_no","marks","result_status"], results),
]:
    with open(os.path.join(DATA_DIR, fname), "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(header)
        w.writerows(rows)

print(f"Generated {len(enrolments)} records in {DATA_DIR}")