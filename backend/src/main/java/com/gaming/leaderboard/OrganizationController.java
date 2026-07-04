package com.gaming.leaderboard;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/orgs")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:8080"})
@RequiredArgsConstructor
public class OrganizationController {

    private final OrganizationRepository organizationRepository;

    @PostMapping("/signup")
    public ResponseEntity<Void> signup(@RequestBody Organization org) {
        if (organizationRepository.existsById(org.getOrgId())) {
            return ResponseEntity.badRequest().build();
        }
        organizationRepository.save(org);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/check")
    public ResponseEntity<OrgResponseDTO> checkOrg(@RequestParam String orgId) {
        return organizationRepository.findById(orgId)
                .map(org -> ResponseEntity.ok(new OrgResponseDTO(org.getOrgName(), org.getSupportedGames())))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/all")
    public ResponseEntity<List<OrgListDTO>> getAllOrgs() {
        List<OrgListDTO> orgs = organizationRepository.findAll().stream()
                .map(org -> new OrgListDTO(org.getOrgId(), org.getOrgName()))
                .collect(Collectors.toList());
        return ResponseEntity.ok(orgs);
    }
}
