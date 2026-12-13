import React from 'react'
import Build from '../components/Build'
import Stack from '../components/Stack'
import Work from '../components/Work'
import What from '../components/What'
import Me from '../components/Me'
import Certificates from '../components/Certificates'
import Process from '../components/Process'
import FAQ from '../components/FAQ'
import Connect from '../components/Connect'
import Footer from '../components/Footer'

const Home = () => {
    return (
        <>
            <main>
                <Build />
                <Stack />
                <Work />
                <What />
                <Me />
                <Certificates />
                <Process />
                <FAQ />
                <Connect />
            </main>
            <Footer />
        </>
    )
}

export default Home