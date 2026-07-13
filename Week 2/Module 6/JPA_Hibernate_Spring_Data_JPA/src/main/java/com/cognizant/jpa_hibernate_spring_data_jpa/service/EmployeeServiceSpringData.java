package com.cognizant.jpa_hibernate_spring_data_jpa.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.cognizant.jpa_hibernate_spring_data_jpa.Employee;
import com.cognizant.jpa_hibernate_spring_data_jpa.repository.EmployeeRepository;

@Service
public class EmployeeServiceSpringData {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Transactional
    public Employee addEmployee(Employee employee) {
        return employeeRepository.save(employee);
    }
}
