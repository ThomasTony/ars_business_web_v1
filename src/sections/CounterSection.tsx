
import React from 'react';
import CountUp from '../components/CountUp'
import projectIcon from '../assets/images/counterup/icon/01.svg'
import mediaIcon from '../assets/images/counterup/icon/02.svg'
import expertIcon from '../assets/images/counterup/icon/03.svg'
import clientIcon from '../assets/images/counterup/icon/04.svg'

const counters = [
    { icon: projectIcon, count: 199, label: 'Successful Projects' },
    { icon: mediaIcon, count: 300, label: 'Media Activities' },
    { icon: expertIcon, count: 699, label: 'Skilled Experts' },
    { icon: clientIcon, count: 120, label: 'Happy Clients' }
];

const CounterSection: React.FC = () => {
    return (
        <div className="rts-counter-up-area rts-section-gap counter-bg">
            <div className="container">
                <div className="row g-5">
                    {counters.map((counter, index) => (
                        <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 col-12" key={counter.label}>
                            <div className={`single-counter ${index > 0 ? 'pl--10' : ''}`}>
                                <div className="icon">
                                    <img
                                        src={counter.icon}
                                        alt=""
                                    />
                                </div>

                                <div className="counter-details">
                                    <h2 className="counter title">
                                        <CountUp className="odometer" value={counter.count} />+
                                    </h2>
                                    <p className="disc">{counter.label}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CounterSection;
