import africanIndustrialSolutionsLogo from '../assets/African_Industrial_Solution.png';
import africanoElectroLogo from '../assets/Africano_Electro.png';
import gtiBankLogo from '../assets/GTI_Bank.png';
import gtiFoundationLogo from '../assets/GTI_Foundation.png';
import gtiHealthcareLogo from '../assets/GTI_Health_Care.png';
import gtiInsuranceLogo from '../assets/GTI_Insurance.png';
import gtiNaturalResourcesLogo from '../assets/GTI_Natural_Resources.png';
import gtiPropertiesLogo from '../assets/GTI_Properties.png';
import gtiSwitchLogo from '../assets/GTI_Switch.png';
import gtiTelecomLogo from '../assets/GTI_Telecom.png';
import gtInvestLogo from '../assets/GT_Invest.png';
import goldCoastPioneerLogo from '../assets/Gold_Coast_Pioneer_Construction.png';
import jobConnectzLogo from '../assets/JOB_Connectz.webp';
import katonLogo from '../assets/KATON.png';
import katon360Logo from '../assets/Katon_360.svg';
import kaTechnologiesLogo from '../assets/KA_Technologies.png';
import lmsGhanaLogo from '../assets/LMS_Ghana.png';
import passLogo from '../assets/PASS.png';
import passRideLogo from '../assets/PASS_Ride.png';
import passmallLogo from '../assets/passmall.png';
import rlgLogo from '../assets/RLG.png';
import saoPayLogo from '../assets/sao-pay-logo.png';
import gtiHoldingLogo from '../assets/gti-holding-logo.png';

export const subsidiaries = [
  {
    id: 'gti-holdings',
    name: 'GTI Holding',
    mark: 'GTI',
    label: "HOLDING",
    logo: gtiHoldingLogo,
  },
  {
    id: 'ka-technologies',
    name: 'KA Technologies',
    mark: 'KA',
    label: 'TECHNOLOGIES',
    logo: kaTechnologiesLogo,
  },
  { id: 'katon', name: 'KATON', mark: 'KATON', label: '', logo: katonLogo },
  { id: 'katon-360', name: 'Katon 360', mark: 'KATON', label: '360', logo: katon360Logo },
  {
    id: 'gti-healthcare',
    name: 'GTI Healthcare',
    mark: 'GTI',
    label: 'HEALTHCARE',
    logo: gtiHealthcareLogo,
  },
  {
    id: 'gti-properties',
    name: 'GTI Properties',
    mark: 'GTI',
    label: 'PROPERTIES',
    logo: gtiPropertiesLogo,
  },
  {
    id: 'ais',
    name: 'African Industrial Solutions',
    mark: 'AIS',
    label: 'AFRICAN INDUSTRIAL SOLUTIONS',
    logo: africanIndustrialSolutionsLogo,
  },
  {
    id: 'gnrl',
    name: 'GTI Natural Resources Limited',
    mark: 'GNRL',
    label: 'NATURAL RESOURCES',
    logo: gtiNaturalResourcesLogo,
  },
  {
    id: 'ael',
    name: 'Africano Electro Limited',
    mark: 'AEL',
    label: 'AFRICANO ELECTRO',
    logo: africanoElectroLogo,
  },
  {
    id: 'gcpcl',
    name: 'Gold Coast Pioneer Construction Limited',
    mark: 'GCPCL',
    label: 'GOLD COAST PIONEER',
    logo: goldCoastPioneerLogo,
  },
  {
    id: 'job-connectz',
    name: 'JOB Connectz',
    mark: 'JOB',
    label: 'CONNECTZ',
    logo: jobConnectzLogo,
  },
  {
    id: 'pass',
    name: 'PASS Industries',
    mark: 'PASS',
    label: 'PAN AFRICAN SWITCH SYSTEM',
    logo: passLogo,
  },
  {
    id: 'passmall',
    name: 'Passmall',
    mark: 'PASS',
    label: 'MALL',
    logo: passmallLogo,
  },
  {
    id: 'gti-switch',
    name: 'GTI Switch',
    mark: 'GTI',
    label: 'SWITCH',
    logo: gtiSwitchLogo,
  },
  {
    id: 'gti-bank',
    name: 'GTI Bank',
    mark: 'GTI',
    label: 'BANK',
    logo: gtiBankLogo,
  },
  {
    id: 'lms-ghana',
    name: 'LMS Ghana',
    mark: 'LMS',
    label: 'GHANA',
    logo: lmsGhanaLogo,
  },
  {
    id: 'gt-invest',
    name: 'GT Invest',
    mark: 'GT',
    label: 'INVEST',
    logo: gtInvestLogo,
  },
  {
    id: 'gti-telecom',
    name: 'GTI Telecom',
    mark: 'GTI',
    label: 'TELECOM',
    logo: gtiTelecomLogo,
  },
  {
    id: 'gti-foundation',
    name: 'GTI Foundation',
    mark: 'GTI',
    label: 'FOUNDATION',
    logo: gtiFoundationLogo,
  },
  {
    id: 'pass-ride',
    name: 'PASS Ride',
    mark: 'PASS',
    label: 'RIDE',
    logo: passRideLogo,
  },
  {
    id: 'sao-pay',
    name: 'SAO Pay',
    mark: 'SAO',
    label: 'PAY',
    logo: saoPayLogo,
  },
  {
    id: 'rlg',
    name: 'RLG',
    mark: 'RLG',
    label: 'ACCURATE LIMITED',
    logo: rlgLogo,
  },
  {
    id: 'gti-insurance',
    name: 'GTI Insurance',
    mark: 'GTI',
    label: 'INSURANCE',
    logo: gtiInsuranceLogo,
  },
];

export function getSubsidiary(id) {
  return subsidiaries.find((subsidiary) => subsidiary.id === id);
}
