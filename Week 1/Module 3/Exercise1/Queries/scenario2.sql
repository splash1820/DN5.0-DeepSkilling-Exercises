#### Scenario 2: Promote customers to VIP status based on balance > $10,000
DELIMITER //

CREATE PROCEDURE PromoteToVIP()
BEGIN
    DECLARE done INT DEFAULT FALSE;
    DECLARE v_customer_id INT;

    -- Declare cursor to fetch customers with balance > 10,000
    DECLARE cur_customers CURSOR FOR
        SELECT customer_id
        FROM CUSTOMERS
        WHERE balance > 10000;

    DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = TRUE;

    OPEN cur_customers;

    read_loop: LOOP
            FETCH cur_customers INTO v_customer_id;

            IF done THEN
                LEAVE read_loop;
    END IF;

            -- Update VIP status
    UPDATE CUSTOMERS
    SET is_vip = TRUE
    WHERE customer_id = v_customer_id;
    END LOOP;

    CLOSE cur_customers;

    SELECT * from CUSTOMERS;
END //

DELIMITER ;

CALL PromoteToVIP();