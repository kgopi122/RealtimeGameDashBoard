package com.gaming.leaderboard;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CricketBatsmanUpdateDTO {
    private String orgId;
    private String format;
    private String playerId;
    private int runsToAdd;
    private int ballsFacedToAdd;
    private boolean isDummy;
}
