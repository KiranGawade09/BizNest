import React from 'react';
import '../styles/HomePage.css';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css'; 
import 'slick-carousel/slick/slick-theme.css';

const HomePage = () => {
    const carouselSettings = {
        dots: true,
        infinite: true,
        speed: 2000,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 4000,
        arrows: true
    };

    return (
        <div className="homepage-container">

            {/* Landing Section with Mission Statement */}
            <section className="landing-section">
                <img 
                    src="/Images/landingpage.jpg" 
                    alt="Welcome to Bizcafe" 
                    className="landing-image"
                />
                <div className="mission-overlay">
                    <h1>At Bizcafe, our mission is simple — to craft exceptional coffee experiences that bring people together.</h1>
                    <p>
                        We believe in using the finest ingredients, brewing with passion, and serving with warmth. Whether you're here for a quick espresso shot or a relaxing chat over cappuccino, we aim to create moments that feel like home, one cup at a time.
                    </p>
                    <div className="cafe-effect">☕ Brewing Moments, One Cup at a Time ☕</div>
                </div>
            </section>

            {/* Carousel Section */}
            <section className="scrolling-foods">
                <h2>Our Delicious Dishes</h2>
                <div className="carousel-container">
                    <Slider {...carouselSettings}>
                        <div><img src="/Images/Drink01.jpg" alt="Drink 1" className="carousel-item"/></div>
                        <div><img src="/Images/Drink02.jpg" alt="Drink 2" className="carousel-item"/></div>
                        <div><img src="/Images/Drink03.jpg" alt="Drink 3" className="carousel-item"/></div>
                        <div><img src="/Images/Drink04.jpg" alt="Drink 4" className="carousel-item"/></div>
                    </Slider>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
