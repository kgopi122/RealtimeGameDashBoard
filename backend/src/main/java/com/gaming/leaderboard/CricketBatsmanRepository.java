package com.gaming.leaderboard;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CricketBatsmanRepository extends MongoRepository<CricketBatsman, String> {
}
