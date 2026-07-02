package com.devanshi.contact_dashboard_security.controller;

import com.devanshi.contact_dashboard_security.entity.Contact;
import com.devanshi.contact_dashboard_security.repository.ContactRepository;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.List;

@Controller
public class ContactController {

    private final ContactRepository contactRepository;

    public ContactController(ContactRepository contactRepository) {
        this.contactRepository = contactRepository;
    }

    // Loads the HTML page
    @GetMapping("/contacts")
    public String showContacts(Model model) {
        return "contacts";
    }

    // Returns JSON data for JavaScript fetch()
    @GetMapping("/api/contacts")
    @ResponseBody
    public List<Contact> getContacts() {
        return contactRepository.findAll();
    }
}