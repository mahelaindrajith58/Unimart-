package lk.ac.kln.unimart.listing.mapper;

import lk.ac.kln.unimart.listing.dto.ListingResponse;
import lk.ac.kln.unimart.listing.entity.Listing;
import org.springframework.stereotype.Component;

@Component
public class ListingMapper {
    public ListingResponse toResponse(Listing listing) {
        if (listing == null) return null;
        return new ListingResponse(
            listing.getId(),
            listing.getSeller() != null ? listing.getSeller().getId() : null,
            listing.getSeller() != null ? listing.getSeller().getFullName() : null,
            listing.getCategory() != null ? listing.getCategory().getId() : null,
            listing.getCategory() != null ? listing.getCategory().getName() : null,
            listing.getTitle(),
            listing.getDescription(),
            listing.getPrice(),
            listing.getStatus(),
            listing.getCreatedAt(),
            listing.getUpdatedAt()
        );
    }
}
