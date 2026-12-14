CREATE OR REPLACE PROCEDURE sp_assign_grade_and_pass AS
BEGIN
    UPDATE fact_enrolment_result
    SET
        is_withdrawn = CASE WHEN enrolment_status = 'Withdrawn' THEN 1 ELSE 0 END,
        grade = CASE
            WHEN enrolment_status = 'Withdrawn' THEN 'W'
            WHEN marks IS NULL OR result_status = 'Missing' THEN 'I'
            WHEN marks >= 80 THEN 'A'
            WHEN marks >= 65 THEN 'B'
            WHEN marks >= 50 THEN 'C'
            WHEN marks >= 40 THEN 'D'
            ELSE 'F'
        END,
        is_pass = CASE
            WHEN enrolment_status = 'Withdrawn' THEN NULL
            WHEN marks IS NOT NULL AND marks >= 40 THEN 1
            ELSE 0
        END;

    COMMIT;
    DBMS_OUTPUT.PUT_LINE('Grades and pass flags updated successfully.');
END sp_assign_grade_and_pass;
/