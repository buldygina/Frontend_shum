'use client'
import React from 'react';
import '@/app/globals.css';
import {CiSearch} from "react-icons/ci";
import {TiUser} from "react-icons/ti";
import {IoMdInformationCircle} from "react-icons/io";
import {IoTicket} from "react-icons/io5";
import {FaMapPin} from "react-icons/fa6";

export default function Home() {
    const [currentSlide, setCurrentSlide] = React.useState(1);
    const [direction, setDirection] = React.useState('forward');
    const [currentEventGroup, setCurrentEventGroup] = React.useState(0);
    const getTicketTitleColor = (index) => {
        return index % 2 === 0 ? '#E60085' : '#0EF3C8';
    };
    const slides = [
        {
            src: "/Concert foto left.png",
            alt: "Concert left",
            title: "Концерт Jason Derulo",
            location: "Санкт-Петербург",
            date: "19 июля",
            hasButtons: true
        },
        {
            src: "/Foto.png",
            alt: "Main concert",
            title: "Linkin Park",
            location: 'Москва, стадион "Лужники"',
            date: "22-23 июня",
            hasButtons: true
        },
        {
            src: "/Concert foto right.png",
            alt: "Concert right",
            title: "Концерт Coldplay",
            location: "Краснодар",
            date: "30 июня",
            hasButtons: true
        }
    ];

    const upcomingEvents = [
        {
            src: "/Rectangle 63.png",
            alt: "Fireball party",
            title: "Вечеринка в клубе Fireball",
            location: "Санкт-Петербург"
        },
        {
            src: "/Rectangle 64.png",
            alt: "Jazz evening",
            title: "Джаз-вечер в клубе The Hat Bar",
            location: "Санкт-Петербург"
        },
        {
            src: "/Rectangle 65.png",
            alt: "Nisha party",
            title: "Вечеринка в клубе Nisha",
            location: "Калининград"
        },
        {
            src: "/Rectangle 66.png",
            alt: "Kanye concert",
            title: "Концерт Kanye",
            location: "Москва"
        },
        {
            src: "/Rectangle 63.png",
            alt: "Additional event 1",
            title: "Вечеринка в клубе Fireball",
            location: "Санкт-Петербург"
        },
        {
            src: "/Rectangle 64.png",
            alt: "Additional event 2",
            title: "Джаз-вечер в клубе The Hat Bar",
            location: "Москва"
        },
        {
            src: "/Rectangle 65.png",
            alt: "Additional event 3",
            title: "Вечеринка в клубе Nisha",
            location: "Казань"
        },
        {
            src: "/Rectangle 66.png",
            alt: "Additional event 4",
            title: "Концерт Kanye",
            location: "Сочи"
        }
    ];

    const groupSize = 4;
    const eventGroups = [];
    for (let i = 0; i < upcomingEvents.length; i += groupSize) {
        eventGroups.push(upcomingEvents.slice(i, i + groupSize));
    }
    const splitEventTitle = (title) => {
        const patterns = [
            {type: "Концерт", regex: /^Концерт\s+(.+)$/},
            {type: "Вечеринка в клубе", regex: /^Вечеринка в клубе\s+(.+)$/},
            {type: "Джаз-вечер в клубе", regex: /^Джаз-вечер в клубе\s+(.+)$/},
            {type: "Фестиваль", regex: /^Фестиваль\s+(.+)$/},
            {type: "Рок-вечер в клубе", regex: /^Рок-вечер в клубе\s+(.+)$/},
            {type: "DJ-вечеринка в клубе", regex: /^DJ-вечеринка в клубе\s+(.+)$/}
        ];

        for (const pattern of patterns) {
            const match = title.match(pattern.regex);
            if (match) {
                return {
                    type: pattern.type,
                    name: match[1]
                };
            }
        }
        return {
            type: "",
            name: title
        };
    };
    const getNameColor = (index) => {
        return index % 2 === 0 ? '#E60085' : '#0EF3C8';
    };

    React.useEffect(() => {
        const timer = setInterval(() => {
            if (direction === 'forward') {
                if (currentSlide === slides.length - 1) {
                    setDirection('backward');
                    setCurrentSlide(currentSlide - 1);
                } else {
                    setCurrentSlide(currentSlide + 1);
                }
            } else {
                if (currentSlide === 0) {
                    setDirection('forward');
                    setCurrentSlide(currentSlide + 1);
                } else {
                    setCurrentSlide(currentSlide - 1);
                }
            }
        }, 5000);

        return () => clearInterval(timer);
    }, [currentSlide, direction, slides.length]);

    React.useEffect(() => {
        const timer = setInterval(() => {
            setCurrentEventGroup((prev) => (prev + 1) % eventGroups.length);
        }, 5000);

        return () => clearInterval(timer);
    }, [eventGroups.length]);

    const nextSlide = () => {
        if (currentSlide < slides.length - 1) {
            setCurrentSlide(currentSlide + 1);
            setDirection('forward');
        }
    };

    const prevSlide = () => {
        if (currentSlide > 0) {
            setCurrentSlide(currentSlide - 1);
            setDirection('backward');
        }
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
        setDirection(index > currentSlide ? 'forward' : 'backward');
    };

    const getSlideClass = (index) => {
        return `carousel-slide ${index === currentSlide ? 'active' : ''}`;
    };

    const getContainerStyle = () => {
        const slideWidth = 33.333;
        const offset = -((currentSlide - 1) * slideWidth);
        return {
            transform: `translateX(${offset}%)`
        };
    };

    const goToEventGroup = (index) => {
        setCurrentEventGroup(index);
    };
    const [broadcasts, setBroadcasts] = React.useState([
        {
            src: "/broadcast1.png",
            alt: "Jason Derulo",
            title: "Концерт Jason Derulo",
            date: "3 дня назад"
        },
        {
            src: "/broadcast2.png",
            alt: "The Weeknd",
            title: "Концерт The Weeknd",
            date: "1 неделю назад"
        },
        {
            src: "/broadcast3.png",
            alt: "Billie Eillish",
            title: "Концерт Billie Eillish",
            date: "2 недели назад"
        },
        {
            src: "/broadcast4.png",
            alt: "Bewhy",
            title: "Концерт Bewhy",
            date: "2 месяца назад"
        },
        {
            src: "/broadcast1.png",
            alt: "Jason Derulo",
            title: "Концерт Jason Derulo",
            date: "3 месяца назад"
        },
        {
            src: "/broadcast2.png",
            alt: "The Weeknd",
            title: "Концерт The Weeknd",
            date: "4 месяца назад"
        },
        {
            src: "/broadcast3.png",
            alt: "Billie Eillish",
            title: "Концерт Billie Eillish",
            date: "5 месяцев назад"
        },
        {
            src: "/broadcast4.png",
            alt: "Bewhy",
            title: "Концерт Bewhy",
            date: "6 месяцев назад"
        }
    ]);
    const [tickets, setTickets] = React.useState([
        {
            src: "/ticket1.png",
            alt: "Kanye West",
            title: "Концерт Kanye West",
            price: "от 10.000 ₽"
        },
        {
            src: "/ticket2.png",
            alt: "Linkin Park",
            title: "Концерт Linkin Park",
            price: "от 7.000 ₽"
        },
        {
            src: "/ticket3.png",
            alt: "Jason Derulo",
            title: "Концерт Jason Derulo",
            price: "от 7.000 ₽"
        },
        {
            src: "/ticket4.png",
            alt: "Coldplay",
            title: "Концерт Coldplay",
            price: "от 9.000 ₽"
        },
        {
            src: "/ticket1.png",
            alt: "Концерт Kanye West",
            title: "Концерт Kanye West",
            price: "от 8.000 ₽"
        },
        {
            src: "/ticket2.png",
            alt: "Additional ticket 2",
            title: "Концерт Linkin Park",
            price: "от 6.000 ₽"
        },
        {
            src: "/ticket3.png",
            alt: "Additional ticket 3",
            title: "Концерт Jason Derulo",
            price: "от 11.000 ₽"
        },
        {
            src: "/ticket4.png",
            alt: "Additional ticket 4",
            title: "Концерт Coldplay",
            price: "от 12.000 ₽"
        }
    ]);
    const [shop, setShop] = React.useState([
        {
            src: "/shop1.png",
            alt: "BR x Pleasures",
            title: "BR x Pleasures Venue Heavyweight Shirt Multi",
            price: "6.990 ₽"
        },
        {
            src: "/shop2.png",
            alt: "BR x Pleasures",
            title: "BR x Pleasures Aqua Football Jersey Black",
            price: "9.990 ₽"
        },
        {
            src: "/shop3.png",
            alt: "BR x Pleasures",
            title: "BR x Pleasures Aqua Shorts Black",
            price: "8.499 ₽"
        },
        {
            src: "/shop4.png",
            alt: "Hand Fan Black",
            title: "Hand Fan Black",
            price: "1.699 ₽"
        },
        {
            src: "/shop1.png",
            alt: "BR x Pleasures",
            title: "BR x Pleasures Venue Heavyweight Shirt Multi",
            price: "6.990 ₽"
        },
        {
            src: "/shop2.png",
            alt: "BR x Pleasures",
            title: "BR x Pleasures Aqua Football Jersey Black",
            price: "9.990 ₽"
        },
        {
            src: "/shop3.png",
            alt: "BR x Pleasures",
            title: "BR x Pleasures Aqua Shorts Black",
            price: "8.499 ₽"
        },
        {
            src: "/shop4.png",
            alt: "Hand Fan Black",
            title: "Hand Fan Black",
            price: "1.699 ₽"
        }
    ]);
    return (
        <div>
            <div className='hero-section'>
                <div className='headerHomePage'>
                    <div className='logo'>
                        <img src={"/shum logo.png"} style={{width: '60%'}} alt=""/>
                    </div>
                    <div className='sectionsHeader' style={{color: 'white', fontSize: '20px'}}>
                        <p>Мероприятия</p>
                        <p>Записи Концертов</p>
                        <p>Билеты</p>
                        <p>Магазин</p>
                        <p>О нас</p>
                    </div>
                    <div className='searchAndExit'>
                        <CiSearch style={{color: 'white'}} size={30}/>
                        <button className='buttonExit'
                                style={{
                                    backgroundColor: '#E60085',
                                    borderRadius: '15px',
                                    width: '120px',
                                    height: '40px',
                                    color: 'white',
                                    border: 'none',
                                    fontSize: '17px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '5px'
                                }}>
                            <TiUser size={23}/>
                            Войти
                        </button>
                    </div>
                </div>
                <div className='description'>
                    <h1 style={{color: 'white', fontSize: '40px'}}>Музыка. Свет. Люди. SHUM.</h1>
                    <p style={{color: 'white', fontSize: '24px'}}>Shum — это пространство громкой музыки и живых
                        эмоций.</p>
                    <p style={{color: 'white', fontSize: '24px'}}>Мы собираем под одной крышей лучшие вечеринки,
                        концерты и
                        лайвы, где энергия не заканчивается до рассвета.</p>
                </div>
                <div className="carousel-with-info">
                    <div className="simple-carousel">
                        <div
                            className="carousel-container"
                            style={getContainerStyle()}
                        >
                            {slides.map((slide, index) => (
                                <div key={index} className={getSlideClass(index)}>
                                    <img src={slide.src} alt={slide.alt}/>
                                </div>
                            ))}
                        </div>
                        <button className="carousel-btn prev" onClick={prevSlide}>‹</button>
                        <button className="carousel-btn next" onClick={nextSlide}>›</button>
                        <div className="carousel-indicators">
                            {slides.map((_, index) => (
                                <button
                                    key={index}
                                    className={`indicator ${index === currentSlide ? 'active' : ''}`}
                                    onClick={() => goToSlide(index)}
                                />
                            ))}
                        </div>
                    </div>
                    <div className="event-info">
                        <h2 className="event-title">{slides[currentSlide].title}</h2>
                        <div className='location-date'>
                            <div className='backgroundEventLocation'>
                                <p className="event-location">
                                    <FaMapPin size={25} style={{color: '#E60085'}}/>{slides[currentSlide].location}
                                </p>
                                <p className="event-date">{slides[currentSlide].date}</p>
                            </div>
                        </div>
                        {slides[currentSlide].hasButtons && (
                            <div className="event-buttons">
                                <button className="btn-details">
                                    <IoMdInformationCircle size={20}/>
                                    Подробнее
                                </button>
                                <button className="btn-tickets">
                                    <IoTicket size={20}/>
                                    Купить билеты
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <div className='main-content'>
                <div className='upcomingEventsTitle'>
                    <h1>Предстоящие события</h1>
                    <div className='upcomingEventsText'>
                        <p>Не пропусти самые</p>
                        <div className='shumUpcomingEvents'>
                            <p style={{color: '#E60085'}}>shum</p>
                            <p>ные</p>
                        </div>
                        <p>вечеринки!</p>
                    </div>
                    <div className="events-carousel">
                        <div className="events-carousel-container">
                            {eventGroups.map((group, groupIndex) => (
                                <div
                                    key={groupIndex}
                                    className={`events-carousel-group ${groupIndex === currentEventGroup ? 'active' : ''}`}
                                >
                                    {group.map((event, eventIndex) => {
                                        const {type, name} = splitEventTitle(event.title);
                                        return (
                                            <div key={eventIndex} className="event-card">
                                                <img src={event.src} alt={event.alt}/>
                                                <div className="event-card-info">
                                                    <h3 className="event-card-title">
                                                        {type && <span className="event-type">{type} </span>}
                                                        <span
                                                            className="event-name"
                                                            style={{color: getNameColor(eventIndex)}}
                                                        >
                                                        {name}
                                                    </span>
                                                    </h3>
                                                    <p className="event-card-location">
                                                        {event.location}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            ))}
                        </div>
                        <div className="events-carousel-indicators">
                            {eventGroups.map((_, index) => (
                                <button
                                    key={index}
                                    className={`events-indicator ${index === currentEventGroup ? 'active' : ''}`}
                                    onClick={() => goToEventGroup(index)}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className='broadcasts'>
                <div className='broadcastsTitle'>
                    <h1 style={{color: 'white', fontSize: '40px'}}>По</h1>
                    <h1 style={{color: '#0EF3C8', fontSize: '40px'}}>shum</h1>
                    <h1 style={{color: 'white', fontSize: '40px'}}>им!</h1>
                </div>
                <p style={{color: 'white', fontSize: '25px'}}>Насладись концертом любимого артиста в отличном
                    качестве.</p>
                <div className="broadcasts-horizontal-scroll">
                    <div className="broadcasts-scroll-container">
                        {broadcasts.map((broadcast, index) => (
                            <div key={index} className="broadcast-card">
                                <img src={broadcast.src} alt={broadcast.alt}/>
                                <div className="broadcast-info">
                                    <h3 className="broadcast-title">{broadcast.title}</h3>
                                    <p className="broadcast-date">{broadcast.date}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className='tickets'>
                <h1 style={{color: 'white', fontSize: '40px'}}>Билеты</h1>
                <div className='ticketsSubtitle'>
                    <p style={{color: 'white', fontSize: '25px'}}>Займи лучшее место в этот</p>
                    <div className='ticketsText'>
                        <p style={{color: '#0EF3C8', fontSize: '25px'}}>shum</p>
                        <p style={{color: 'white', fontSize: '25px'}}>ный вечер!</p>
                    </div>
                </div>
                <div className="tickets-horizontal-scroll">
                    <div className="tickets-scroll-container">
                        {tickets.map((ticket, index) => {
                            const [type, ...artistParts] = ticket.title.split(' ');
                            const artistName = artistParts.join(' ');

                            return (
                                <div key={index} className="ticket-card">
                                    <img src={ticket.src} alt={ticket.alt} />
                                    <div className="ticket-info">
                                        <h3 className="ticket-title">
                                            <span className="ticket-type">{type} </span>
                                            <span
                                                className="ticket-artist"
                                                style={{ color: getTicketTitleColor(index) }}
                                            >
                                {artistName}
                            </span>
                                        </h3>
                                        <p className="ticket-price">{ticket.price}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
            <div className='shop'>
                <h1 style={{color: 'white', fontSize: '40px'}}>Магазин</h1>
                <p style={{color: 'white', fontSize: '25px'}}>Хочешь быть ближе к кумиру? Тогда ты по адресу!</p>
                <div className="shop-horizontal-scroll">
                    <div className="shop-scroll-container">
                        {shop.map((shop, index) => (
                            <div key={index} className="shop-card">
                                <img src={shop.src} alt={shop.alt} />
                                <div className="shop-info">
                                    <h3 className="shop-title">{shop.title}</h3>
                                    <p className="shop-price">{shop.price}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

