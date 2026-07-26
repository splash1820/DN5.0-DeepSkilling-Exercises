package com.cognizant.spring_learn.service;

import com.cognizant.spring_learn.Country;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CountryService {

    @Autowired
    private List<Country> countryList; // all Country beans from context

    public Country getCountry(String code) {
        if (code == null) return null;
        final String c = code.trim();
        return countryList.stream()
                .filter(country -> country.getCode() != null && country.getCode().equalsIgnoreCase(c))
                .findFirst()
                .orElse(null);
    }

    public List<Country> getAllCountries() {
        return countryList;
    }
}
