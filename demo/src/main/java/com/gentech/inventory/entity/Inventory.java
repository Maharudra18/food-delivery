package com.gentech.inventory.entity;

import jakarta.persistence.*;

@Entity
@Table(name="tbl_inventory")
public class inventory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;
    @Column(name="category")
    private String category;
    @Column(name = "inventory_stock")
    private long stock;

     public inventory(){

     }
    public inventory(String category, long stock) {
        this.category = category;
        this.stock = stock;
    }

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public long getStock() {
        return stock;
    }

    public void setStock(long stock) {
        this.stock = stock;
    }
}
