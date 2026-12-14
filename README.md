# 🎓 Student Performance & Attendance Dashboard

**Domain:** HR & Education  
**Stack:** Python (Pandas) · Oracle SQL & PL/SQL · Power BI (`.pbix`) · Light-Theme Web UI

## 📌 Problem Statement & KPI Definitions
Academic and HR/L&D teams need an accurate view of student attendance, marks, and pass rates across courses and terms—without metrics being distorted by withdrawn students, repeat attempts, or missing results.

- **Pass Rate (%):** `(Passed Active Students ÷ Eligible Active Enrolled) × 100` *(withdrawn students excluded from denominator)*
- **Average Attendance (%):** Mean `attendance_pct` across active enrolments
- **Withdrawn Count:** Enrolments with `enrolment_status = 'Withdrawn'` (`grade = 'W'`)
- **Repeat Attempts:** Enrolments with `attempt_no > 1`
- **Missing Results:** Active enrolments with `marks IS NULL` (`grade = 'I'`)

## 🏗️ Architecture & Star Schema
- **Fact Table:** `fact_enrolment_result` (`enrolment_id`, `student_id`, `course_code`, `term_id`, `attempt_no`, `attendance_pct`, `marks`, `grade`, `is_pass`, `is_withdrawn`)
- **Dimension Tables:** `dim_student`, `dim_course`, `dim_term`

## 🚀 How to Run
1. **Python ETL:** `python backend/scripts/generate_sample_data.py` then `python backend/scripts/clean_and_merge.py`
2. **Oracle SQL / PL/SQL:** Run `backend/sql/01_ddl_star_schema.sql`, `01b_insert_data.sql`, `02_plsql_grade_procedure.sql` (`EXEC sp_assign_grade_and_pass;`), and `03_views_and_kpi_queries.sql`
3. **Frontend Preview:** Run `python -m http.server 5500` and open `http://localhost:5500/frontend/`
4. **Power BI:** Open `Student_Performance_Dashboard.pbix`