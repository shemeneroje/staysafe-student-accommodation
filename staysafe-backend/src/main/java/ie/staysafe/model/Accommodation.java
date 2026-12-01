package ie.staysafe.model;

import jakarta.persistence.*;

@Entity
@Table(name = "accommodations")
public class Accommodation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    private String location;

    private Double price;

    private String description;

    private String propertyType;

    private String imageUrl;

    private Integer bedrooms;

    private Integer occupants;

    @Column(columnDefinition = "TEXT")
    private String facilities;

    // set the accommodation id
    public void setId(Long id) {
        this.id = id;
    }
    // get the accommodation id
    public Long getId() {
    return id;}

    // get the accommodation title
    public String getTitle() {
        return title;
    }

    // set the accommodation title
    public void setTitle(String title) {
        this.title = title;
    }

    // get the accommodation location
    public String getLocation() {
        return location;
    }

    // set the accommodation location
    public void setLocation(String location) {
        this.location = location;
    }

    // get the monthly price
    public Double getPrice() {
        return price;
    }

    // set the monthly price
    public void setPrice(Double price) {
        this.price = price;
    }

    // get the accommodation description
    public String getDescription() {
        return description;
    }

    // set the accommodation description
    public void setDescription(String description) {
        this.description = description;
    }

    // get the property type
    public String getPropertyType() {
        return propertyType;
    }

    // set the property type
    public void setPropertyType(String propertyType) {
        this.propertyType = propertyType;
    }

    // get the property image
    public String getImageUrl() {
        return imageUrl;
    }

    // set the property image
    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    // get the number of bedrooms
    public Integer getBedrooms() {
        return bedrooms;
    }

    // set the number of bedrooms
    public void setBedrooms(Integer bedrooms) {
        this.bedrooms = bedrooms;
    }

    // get the number of occupants
    public Integer getOccupants() {
        return occupants;
    }

    // set the number of occupants
    public void setOccupants(Integer occupants) {
        this.occupants = occupants;
    }

    // get the property facilities
    public String getFacilities() {
        return facilities;
    }

    // set the property facilities
    public void setFacilities(String facilities) {
        this.facilities = facilities;
    }
}
