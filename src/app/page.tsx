'use client';

import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { ValuePropositions } from '../components/ValuePropositions';
import { FeatureGrid } from '../components/FeatureGrid';
import { HowItWorks } from '../components/HowItWorks';
import { SchedulingFeature } from '../components/SchedulingFeature';
import { Testimonials } from '../components/Testimonials';
import { Footer } from '../components/Footer';
import { AuthModal } from '../components/AuthModal';

export default function Home() {
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

    const handleOpenAuth = () => setIsAuthModalOpen(true);
    const handleCloseAuth = () => setIsAuthModalOpen(false);

    return (
        <div className="min-h-screen flex flex-col">
            <Header onOpenAuth={handleOpenAuth} />
            <main className="flex-grow">
                <Hero onOpenAuth={handleOpenAuth} />
                <ValuePropositions />
                <FeatureGrid />
                <HowItWorks />
                <SchedulingFeature />
                <Testimonials />
            </main>
            <Footer />

            <AuthModal
                isOpen={isAuthModalOpen}
                onClose={handleCloseAuth}
            />
        </div>
    );
}
