import { localized, sameInEveryLocale } from '../i18n/locale';
import { Certification } from '../models/certification.model';

export const CERTIFICATIONS: readonly Certification[] = [
  {
    title: sameInEveryLocale(
      'Microsoft Certified: Security, Compliance, and Identity Fundamentals (SC-900)',
    ),
    issuer: 'Microsoft',
    image: '/certifications/microsoft-sci-fundamentals.jpg',
    date: localized('24 de julho de 2022', 'July 24, 2022'),
    credentialId: 'I360-6437',
  },
  {
    title: sameInEveryLocale('Microsoft Certified: Azure Fundamentals (AZ-900)'),
    issuer: 'Microsoft',
    image: '/certifications/microsoft-azure-fundamentals.png',
    date: localized('26 de junho de 2022', 'June 26, 2022'),
    credentialId: 'I326-6838',
  },
  {
    title: sameInEveryLocale('MTA: Security Fundamentals'),
    issuer: 'Microsoft',
    image: '/certifications/mta-security-fundamentals.jpg',
    date: localized('22 de maio de 2022', 'May 22, 2022'),
    credentialId: 'I277-2564',
  },
  {
    title: sameInEveryLocale('Microsoft Certified: Azure Data Fundamentals (DP-900)'),
    issuer: 'Microsoft',
    image: '/certifications/microsoft-azure-data-fundamentals.png',
    date: localized('01 de maio de 2022', 'May 1, 2022'),
    credentialId: 'I248-6726',
  },
  {
    title: sameInEveryLocale('MTA: Mobility and Device Fundamentals'),
    issuer: 'Microsoft',
    image: '/certifications/mta-mobility-device-fundamentals.jpg',
    date: localized('03 de abril de 2022', 'April 3, 2022'),
    credentialId: '1214-0902',
  },
  {
    title: sameInEveryLocale('MTA: Software Development Fundamentals'),
    issuer: 'Microsoft',
    image: '/certifications/mta-software-development-fundamentals.jpg',
    date: localized('13 de março de 2022', 'March 13, 2022'),
    credentialId: 'I180-2734',
  },
  {
    title: sameInEveryLocale('MTA: Database Fundamentals'),
    issuer: 'Microsoft',
    image: '/certifications/mta-database-fundamentals.jpg',
    date: localized('05 de março de 2022', 'March 5, 2022'),
    credentialId: 'I168-7012',
  },
  {
    title: sameInEveryLocale('MTA: Introduction to Programming Using JavaScript'),
    issuer: 'Microsoft',
    image: '/certifications/mta-javascript.jpg',
    date: localized('12 de fevereiro de 2022', 'February 12, 2022'),
    credentialId: 'I141-0593',
  },
  {
    title: sameInEveryLocale('MTA: HTML5 Application Development Fundamentals'),
    issuer: 'Microsoft',
    image: '/certifications/mta-html5-application-development.jpg',
    date: localized('08 de janeiro de 2022', 'January 8, 2022'),
    credentialId: 'I103-4664',
  },
  {
    title: sameInEveryLocale('MTA: Introduction to Programming Using HTML and CSS'),
    issuer: 'Microsoft',
    image: '/certifications/mta-html-css.png',
    date: localized('11 de setembro de 2021', 'September 11, 2021'),
    credentialId: 'H963-1258',
  },
];
