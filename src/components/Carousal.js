import React from "react";

export default function Carousal() {
  return (
    <div>
      <div
        id="carouselExampleFade"
        className="carousel slide carousel-fade"
        data-bs-ride="carousel"
        style={{objectFit:"contain !important"}}
      >
        <div className="carousel-inner" id="carousel">
          <div className="carousel-caption" style={{ zIndex: "10" }}>
            <form class="d-flex" role="search">
              <input
                class="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
              <button class="btn btn-outline-success text-white bg-success" type="submit">
                Search
              </button>
            </form>
          </div>
          <div className="carousel-item active">
            <img
              src="https://img.freepik.com/premium-photo/hamburger-burgers-carnival-carousel_1170794-34679.jpg?w=900&h=700&fit=crop"
              className="d-block w-100"
              style={{filter: "brightness(30%)"}}
              alt="..."
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://png.pngtree.com/background/20230426/original/pngtree-various-cakes-and-pastries-sitting-on-display-in-a-window-picture-image_2481819.jpg?w=900&h=700&fit=crop"
              className="d-block w-100"
              style={{filter: "brightness(30%)"}}
              alt="..."
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://tse4.mm.bing.net/th/id/OIP.1CUkunM5YTNjbTM4jdz7QQHaFj?cb=ucfimg2&ucfimg=1&w=867&h=650&rs=1&pid=ImgDetMain&o=7&rm=3?w=900&h=700&fit=crop"
              className="d-block w-100"
              style={{filter: "brightness(30%)"}}
              alt="..."
            />
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleFade"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleFade"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
}
