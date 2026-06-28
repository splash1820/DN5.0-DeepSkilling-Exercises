#### Scenario 1: Apply a 1% discount to loan interest rates for customers above 60
DELIMITER //

CREATE PROCEDURE ApplySeniorDiscount()
BEGIN
    DECLARE done INT DEFAULT FALSE;
    DECLARE v_loan_id INT;

    -- Declare cursor to fetch loans for customers > 60
    DECLARE cur_loans CURSOR FOR
SELECT l.loan_id
FROM LOANS l
         JOIN CUSTOMERS c ON l.customer_id = c.customer_id
WHERE c.age > 60;

DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = TRUE;

OPEN cur_loans;

read_loop: LOOP
        FETCH cur_loans INTO v_loan_id;

        IF done THEN
            LEAVE read_loop;
END IF;

        -- Apply the discount
UPDATE LOANS
SET interest_rate = interest_rate - 1.00
WHERE loan_id = v_loan_id;
END LOOP;

CLOSE cur_loans;

SELECT * from LOANS;
END //

DELIMITER ;

CALL ApplySeniorDiscount();