package com.resolveiq.config;

import com.resolveiq.model.Complaint;
import com.resolveiq.repository.ComplaintRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DatabaseSeeder.class);

    private final ComplaintRepository complaintRepository;

    public DatabaseSeeder(ComplaintRepository complaintRepository) {
        this.complaintRepository = complaintRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (complaintRepository.count() == 0) {
            log.info("Seeding initial realistic campus complaint dataset into H2 database...");

            List<Complaint> seedComplaints = List.of(
                new Complaint(
                    "RQ-A3F9K2",
                    "Priya Sharma",
                    "Mess food served during dinner yesterday had undercooked chicken and spoiled curd. Multiple students experienced severe stomach issues.",
                    "Mess",
                    "Critical",
                    "In Progress",
                    "We take food safety with utmost urgency; the mess quality committee has launched an immediate inspection of kitchen inventory.",
                    "Halt current food batch serving, conduct kitchen sanitation inspection, and order immediate food sample lab test."
                ),
                new Complaint(
                    "RQ-B7X4M1",
                    "Vikram Singh",
                    "Hot water geyser in Hostel 3 bathroom 204 is throwing electric sparks when turned on.",
                    "Hostel",
                    "Critical",
                    "Resolved",
                    "Safety emergency acknowledged; electrical technicians have isolated the power circuit and replaced the faulty heating element.",
                    "Isolate main power breaker for bathroom 204 immediately and dispatch senior electrician to replace burnt wiring."
                ),
                new Complaint(
                    "RQ-C9L2W5",
                    "Rohan Verma",
                    "The water cooler on the 2nd floor of Boys Hostel Block B is leaking heavily and creating a slippery hazard near the stairs.",
                    "Infrastructure",
                    "High",
                    "Pending",
                    "Thank you for alerting maintenance; our facilities team has dispatched a plumber to fix the leaking water cooler in Block B.",
                    "Deploy janitorial staff for immediate floor drying and assign plumbing squad to seal water cooler pipe joints."
                ),
                new Complaint(
                    "RQ-D4K8P3",
                    "Aarav Patel",
                    "Wi-Fi router in Library 3rd floor reading room keeps dropping connection every 10 minutes during late-night exam prep.",
                    "Infrastructure",
                    "Medium",
                    "In Progress",
                    "Your connectivity issue has been logged with Campus IT; network engineers are resetting the Block 4 access point.",
                    "Reboot Library 3rd floor access point and upgrade firmware to handle high peak student concurrency."
                ),
                new Complaint(
                    "RQ-E1V6J9",
                    "Ananya Iyer",
                    "Professor's grade upload for CS301 midterms is delayed by 3 weeks, preventing registration for advanced elective modules.",
                    "Academics",
                    "Medium",
                    "Pending",
                    "Your academic inquiry has been forwarded to the CS Department Chair for expedited grade verification.",
                    "Issue reminder notice to CS301 lead instructor and enable manual prerequisite override in student portal."
                )
            );

            complaintRepository.saveAll(seedComplaints);
            log.info("Database successfully seeded with 5 initial complaints with tracking IDs.");
        }
    }
}
