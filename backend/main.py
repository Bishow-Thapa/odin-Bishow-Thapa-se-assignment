from typing import List, Dict


class TokenBucket:
    """
    For Offline request timestamp
    """
    def __init__(self, rate: float, capacity: float):
        self.rate = rate
        self.capacity = capacity
        self.tokens = capacity
        self.prev_time = None

    def process_requests(self, timestamps: List[float]) -> List[Dict]:
        results = []

        for t in timestamps:
            if self.prev_time is None:
                elapsed = 0
                self.tokens = self.capacity
            else:
                elapsed = t - self.prev_time
                self.tokens = min(self.capacity, self.tokens + elapsed * self.rate)

            if self.tokens >= 1:
                allowed = True
                self.tokens -= 1
            else:
                allowed = False

            results.append({
                "t": t,
                "allowed": allowed,
                "tokens_after":  float(round(self.tokens, 10))
            })

            self.prev_time = t

        return results

    def get_tokens(self) -> float:
        return self.tokens


if __name__ == "__main__":
    requests = [0.0, 0.1, 0.2, 1.5, 1.6, 1.7, 3.9, 4.0]
    bucket = TokenBucket(rate=2, capacity=5)
    output = bucket.process_requests(requests)
    for r in output:
        print(r)
