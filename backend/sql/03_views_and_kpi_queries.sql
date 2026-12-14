-- 1. Pass Rate by Course and Term (Withdrawn excluded from denominator)
CREATE OR REPLACE VIEW vw_course_term_pass_rate AS
SELECT
    f.term_id,
    c.course_code,
    c.course_name,
    c.department,
    COUNT(*)                                                AS total_enrolled,
    SUM(CASE WHEN f.is_withdrawn = 1 THEN 1 ELSE 0 END)     AS withdrawn_count,
    SUM(CASE WHEN f.is_withdrawn = 0 THEN 1 ELSE 0 END)     AS eligible_count,
    SUM(CASE WHEN f.is_pass = 1 THEN 1 ELSE 0 END)          AS passed_count,
    ROUND(
        100 * SUM(CASE WHEN f.is_pass = 1 THEN 1 ELSE 0 END)
        / NULLIF(SUM(CASE WHEN f.is_withdrawn = 0 THEN 1 ELSE 0 END), 0),
        2
    )                                                       AS pass_rate_pct,
    ROUND(AVG(CASE WHEN f.is_withdrawn = 0 THEN f.attendance_pct END), 2) AS avg_attendance_pct,
    ROUND(AVG(CASE WHEN f.is_withdrawn = 0 THEN f.marks END), 2)          AS avg_marks
FROM fact_enrolment_result f
JOIN dim_course c ON f.course_code = c.course_code
GROUP BY f.term_id, c.course_code, c.course_name, c.department;

-- 2. Top 5 and Bottom 5 Courses
CREATE OR REPLACE VIEW vw_top_bottom_5_courses AS
WITH course_summary AS (
    SELECT
        c.course_code,
        c.course_name,
        c.department,
        COUNT(*) AS total_enrolled,
        SUM(CASE WHEN f.is_withdrawn = 1 THEN 1 ELSE 0 END) AS withdrawn_count,
        ROUND(
            100 * SUM(CASE WHEN f.is_pass = 1 THEN 1 ELSE 0 END)
            / NULLIF(SUM(CASE WHEN f.is_withdrawn = 0 THEN 1 ELSE 0 END), 0),
            2
        ) AS pass_rate_pct
    FROM fact_enrolment_result f
    JOIN dim_course c ON f.course_code = c.course_code
    GROUP BY c.course_code, c.course_name, c.department
),
ranked AS (
    SELECT cs.*,
           ROW_NUMBER() OVER (ORDER BY pass_rate_pct DESC) AS rank_top,
           ROW_NUMBER() OVER (ORDER BY pass_rate_pct ASC)  AS rank_bottom
    FROM course_summary cs
)
SELECT course_code, course_name, department, total_enrolled, withdrawn_count, pass_rate_pct,
       CASE WHEN rank_top <= 5 THEN 'Top 5' WHEN rank_bottom <= 5 THEN 'Bottom 5' END AS tier
FROM ranked
WHERE rank_top <= 5 OR rank_bottom <= 5;

-- 3. Verify Pass Rate for 3 Courses
SELECT * FROM vw_course_term_pass_rate
WHERE course_code IN ('CS101', 'MATH201', 'HR105')
ORDER BY course_code, term_id;