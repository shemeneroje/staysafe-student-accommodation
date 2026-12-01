
package ie.staysafe.model;

import jakarta.persistence.*;

@Entity
@Table(name = "accommodation_images")
public class AccommodationImage {

    // identify each accommodation image with a unique id
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // connect each image to its accommodation record
    @Column(name = "accommodation_id", nullable = false)
    private Long accommodationId;

    // store the location of the accommodation image
    @Column(name = "image_url", nullable = false, length = 500)
    private String imageUrl;

    // describe the image for accessibility
    @Column(name = "alt_text")
    private String altText;

    // control the order in which images appear in the gallery
    @Column(name = "display_order")
    private Integer displayOrder = 0;

    // create an empty constructor for jpa
    public AccommodationImage() {
    }

    // retrieve the image id
    public Long getId() {
        return id;
    }

    // retrieve the accommodation id
    public Long getAccommodationId() {
        return accommodationId;
    }

    // assign the accommodation id to the image
    public void setAccommodationId(Long accommodationId) {
        this.accommodationId = accommodationId;
    }

    // retrieve the image url
    public String getImageUrl() {
        return imageUrl;
    }

    // assign the image url
    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    // retrieve the image description
    public String getAltText() {
        return altText;
    }

    // assign the image description
    public void setAltText(String altText) {
        this.altText = altText;
    }

    // retrieve the image display order
    public Integer getDisplayOrder() {
        return displayOrder;
    }

    // assign the image display order
    public void setDisplayOrder(Integer displayOrder) {
        this.displayOrder = displayOrder;
    }
}

