CREATE TABLE dim_student (
    student_id    VARCHAR2(20) PRIMARY KEY,
    student_name  VARCHAR2(100) NOT NULL,
    program       VARCHAR2(80),
    cohort_year   NUMBER(4)
);

CREATE TABLE dim_course (
    course_code   VARCHAR2(20) PRIMARY KEY,
    course_name   VARCHAR2(120) NOT NULL,
    department    VARCHAR2(60),
    credits       NUMBER(2)
);

CREATE TABLE dim_term (
    term_id       VARCHAR2(20) PRIMARY KEY,
    academic_year VARCHAR2(10),
    semester      VARCHAR2(20)
);

CREATE TABLE fact_enrolment_result (
    enrolment_id      VARCHAR2(20) PRIMARY KEY,
    student_id        VARCHAR2(20) REFERENCES dim_student(student_id),
    course_code       VARCHAR2(20) REFERENCES dim_course(course_code),
    term_id           VARCHAR2(20) REFERENCES dim_term(term_id),
    attempt_no        NUMBER(2) DEFAULT 1,
    enrolment_status  VARCHAR2(20) NOT NULL,
    total_classes     NUMBER(4),
    attended_classes  NUMBER(4),
    attendance_pct    NUMBER(5,2),
    marks             NUMBER(5,2),
    result_status     VARCHAR2(20),
    grade             VARCHAR2(2),
    is_pass           NUMBER(1),
    is_withdrawn      NUMBER(1) DEFAULT 0
);