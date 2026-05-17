import * as Yup from 'yup';
import {
  LocalShipping as ShippingIcon,
  LockOutlined as LockIcon,
  VerifiedUserOutlined as VerifiedIcon,
  AccountBalanceWalletOutlined as WalletIcon,
} from '@mui/icons-material';

export const checkoutValidationSchema = Yup.object().shape({
  firstName: Yup.string().required('First name is required'),
  lastName: Yup.string().required('Last name is required'),
  email: Yup.string().email('Invalid email address').required('Email is required'),
  phoneNumber: Yup.string()
    .matches(/^[0-9+\s()-]+$/, 'Invalid phone number')
    .required('Phone number is required'),
  postcode: Yup.string().required('Postcode or address is required'),
  city: Yup.string().required('City is required'),
  country: Yup.string().required('Country is required'),
  postageMethod: Yup.string().required('Please select a postage method'),
  paymentMethod: Yup.string().required('Please select a payment method'),
  accountTitle: Yup.string().when('paymentMethod', {
    is: 'bank',
    then: (schema) => schema.required('Account title is required'),
    otherwise: (schema) => schema.notRequired(),
  }),
  accountNumber: Yup.string().when('paymentMethod', {
    is: 'bank',
    then: (schema) => schema.required('Account number is required'),
    otherwise: (schema) => schema.notRequired(),
  }),
  sortCode: Yup.string().when('paymentMethod', {
    is: 'bank',
    then: (schema) => schema.required('Sort code is required'),
    otherwise: (schema) => schema.notRequired(),
  }),
  paypalEmail: Yup.string().when('paymentMethod', {
    is: 'paypal',
    then: (schema) => schema.email('Invalid email').required('PayPal email is required'),
    otherwise: (schema) => schema.notRequired(),
  }),
});

export const checkoutInitialValues = {
  firstName: '',
  lastName: '',
  email: '',
  phoneNumber: '',
  postcode: '',
  city: '',
  country: '',
  postageMethod: 'royalmail',
  paymentMethod: 'bank',
  accountTitle: '',
  accountNumber: '',
  sortCode: '',
  paypalEmail: '',
};

export const checkoutBenefits = [
  {
    icon: <ShippingIcon sx={{ fontSize: 20 }} />,
    title: 'Free & Insured Shipping',
    description:
      'We provide a prepaid, trackable shipping label. Your device is fully insured from your door to ours.',
  },
  {
    icon: <LockIcon sx={{ fontSize: 20 }} />,
    title: '14-Day Price Lock',
    description:
      'Market prices fluctuate, but your offer is guaranteed for 14 days from the moment you place Trade-in.',
  },
  {
    icon: <VerifiedIcon sx={{ fontSize: 20 }} />,
    title: 'Safe & Secure Data',
    description:
      'Your personal and banking information is protected with industry-standard encryption. We never share your data.',
  },
  {
    icon: <WalletIcon sx={{ fontSize: 20 }} />,
    title: 'Fast Payouts',
    description:
      'Get paid within 24 hours of device inspection via your preferred payment method. No hidden fees, ever.',
  },
];

export const textFieldStyles = {
  '& .MuiOutlinedInput-root': {
    borderRadius: '10px',
    backgroundColor: '#fff',
    '& fieldset': {
      borderColor: '#E0E0E0',
    },
    '&:hover fieldset': {
      borderColor: '#BDBDBD',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#171717',
      borderWidth: '1px',
    },
  },
  '& .MuiInputBase-input': {
    fontSize: '0.875rem',
    padding: '10px 14px',
  },
};

export const postageOptionStyles = {
  height: '44px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  px: 2,
  borderRadius: '10px',
  cursor: 'pointer',
  transition: 'all 0.15s ease',
};
