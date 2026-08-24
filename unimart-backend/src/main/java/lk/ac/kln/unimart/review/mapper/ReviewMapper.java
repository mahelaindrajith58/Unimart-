package lk.ac.kln.unimart.review.mapper;

import lk.ac.kln.unimart.review.dto.ReviewResponse;
import lk.ac.kln.unimart.review.entity.Review;
import org.springframework.stereotype.Component;

@Component
public class ReviewMapper {
    public ReviewResponse toResponse(Review review) {
        if (review == null) return null;
        return new ReviewResponse(
            review.getId(),
            review.getOrder() != null ? review.getOrder().getId() : null,
            review.getReviewer() != null ? review.getReviewer().getId() : null,
            review.getReviewer() != null ? review.getReviewer().getFullName() : null,
            review.getReviewee() != null ? review.getReviewee().getId() : null,
            review.getReviewee() != null ? review.getReviewee().getFullName() : null,
            review.getRating(),
            review.getComment(),
            review.getCreatedAt(),
            review.getUpdatedAt()
        );
    }
}
