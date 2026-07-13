package com.cognizant.jpa_hibernate_spring_data_jpa.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.cognizant.jpa_hibernate_spring_data_jpa.Employee;

public interface EmployeeRepository extends JpaRepository<Employee, Integer> {
}
