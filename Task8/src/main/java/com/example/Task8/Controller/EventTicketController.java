
package com.example.Task8.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.Task8.Model.EventTicket;
import com.example.Task8.Service.EventTicketService;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/event-tickets")
public class EventTicketController {

    public final EventTicketService service;

    public EventTicketController(EventTicketService service) {
        this.service = service;
    }

    @PostMapping
    public EventTicket addTicket(@RequestBody EventTicket ticket) {
        return service.addTicket(ticket);
    }

    @GetMapping
    public List<EventTicket> getAllTickets() {
        return service.getAllTickets();
    }

    @GetMapping("/{id}")
    public EventTicket getTicketById(@PathVariable Long id) {
        return service.getTicketById(id);
    }

    @PutMapping("/{id}")
    public EventTicket updateTicket(@PathVariable Long id, @RequestBody EventTicket ticket) {
        return service.updateTicket(ticket, id);
    }

    @DeleteMapping("/{id}")
    public String deleteTicket(@PathVariable Long id) {
        try {
            service.deleteTicket(id);
            return "Deleted Successfully";
        } catch (Exception e) {
            return "ERROR " + e;
        }
    }
}
