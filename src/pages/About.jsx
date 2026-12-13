import React from 'react'
import Me from '../components/Me'
import Stack from '../components/Stack'
import Certificates from '../components/Certificates'
import Footer from '../components/Footer'

const About = () => (
    <>
        <main>
            <Me headingAs="h1" />
            <Stack />
            <Certificates />
        </main>
        <Footer />
    </>
)

export default About
