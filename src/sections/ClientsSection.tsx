
import React from 'react';
import clientOne from '../assets/images/client/1.webp'
import clientTwo from '../assets/images/client/2.webp'
import clientThree from '../assets/images/client/3.webp'
import clientFour from '../assets/images/client/4.webp'
import clientFive from '../assets/images/client/5.webp'
import clientSix from '../assets/images/client/6.webp'

const ClientsSection: React.FC = () => {
    const clients = [
        { image: clientOne, label: 'Client 1' },
        { image: clientTwo, label: 'Client 2' },
        { image: clientThree, label: 'Client 3' },
        { image: clientFour, label: 'Client 4' },
        { image: clientFive, label: 'Client 5' },
        { image: clientSix, label: 'Client 6' },
    ];

    return (
        <div className="rts-trusted-client rts-section-gapBottom">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="title-area-client-client text-center">
                            <p className="client-title">Our Trusted Clients</p>
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="client-wrapper-one">
                        {clients.map((client) => (
                            <a href="#" key={client.label} aria-label={client.label}>
                                <img
                                    src={client.image}
                                    alt=""
                                />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClientsSection;
