package com.gaming.leaderboard;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/leaderboard")
@CrossOrigin(origins = "http://localhost:5173")
@RequiredArgsConstructor
public class LeaderboardController {

    private final LeaderboardEngine leaderboardEngine;

    @PostMapping("/update")
    public ResponseEntity<Void> updateScore(@RequestBody ScoreUpdateDTO dto) {
        leaderboardEngine.updatePlayerScore(dto.getPlayerId(), dto.getScoreToAdd(), dto.isDummy());
        return ResponseEntity.ok().build();
    }

    @GetMapping("/top")
    public ResponseEntity<List<Player>> getTopPlayers(@RequestParam(defaultValue = "10") int n) {
        List<Player> topPlayers = leaderboardEngine.getTopNPlayers(n);
        return ResponseEntity.ok(topPlayers);
    }
}
