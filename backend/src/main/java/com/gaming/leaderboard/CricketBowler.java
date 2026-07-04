package com.gaming.leaderboard;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "cricket_bowlers")
public class CricketBowler {
    @Id
    private String id;
    private String orgId;
    private String format;
    private String playerId;
    private int wickets;
    private int runsConceded;
    private int ballsDelivered;
    private double economy;
    private long lastUpdatedTimestamp;

    public void calculateEconomy() {
        this.economy = (ballsDelivered > 0) ? runsConceded / (ballsDelivered / 6.0) : 0.0;
    }
}
