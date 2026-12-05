package com.example.Task8.DAO;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.Task8.Model.EventTicket;
import com.example.Task8.Repository.EventTicketRepository;

@Component
public class EventTicketDAO {

    public final EventTicketRepository repository;

    public EventTicketDAO(EventTicketRepository repository) {
        this.repository = repository;
    }

    public EventTicket saveTicket(EventTicket ticket) {
        return repository.save(ticket);
    }

    public List<EventTicket> getAllTickets() {
        return repository.findAll();
    }

    public EventTicket getTicketById(Long id) {
        return repository.findById(id).orElseThrow();
    }

    public EventTicket updateTicket(EventTicket ticket, Long id) {

        EventTicket oldData = repository.findById(id).orElseThrow();

        oldData.setEventName(ticket.getEventName());
        oldData.setTicketType(ticket.getTicketType());
        oldData.setTicketCode(ticket.getTicketCode());
        oldData.setTicketPrice(ticket.getTicketPrice());
        oldData.setTotalTickets(ticket.getTotalTickets());
        oldData.setAvailableTickets(ticket.getAvailableTickets());
        oldData.setEventDate(ticket.getEventDate());

        return repository.save(oldData);
    }

    public void deleteTicket(Long id) {
        repository.deleteById(id);
    }
}
