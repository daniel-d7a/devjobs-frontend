import * as Yup from 'yup';

function isHttpUrl(value: string | undefined | null): boolean {
  if (!value) return true;
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export const loginSchema = Yup.object({
  email: Yup.string().trim().email('Enter a valid email address').required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

export const registerSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(80, 'Name must be under 80 characters')
    .required('Name is required'),
  email: Yup.string().trim().email('Enter a valid email address').required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .max(128, 'Password is too long')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords do not match.')
    .required('Please confirm your password'),
});

export const jobFormSchema = Yup.object({
  title: Yup.string()
    .trim()
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must be under 100 characters')
    .required('Job title is required'),
  companyName: Yup.string()
    .trim()
    .min(2, 'Company name must be at least 2 characters')
    .max(80, 'Company name must be under 80 characters')
    .required('Company name is required'),
  companyWebsite: Yup.string()
    .trim()
    .test('http-url', 'Enter a valid http(s) URL', (v) => !v || isHttpUrl(v))
    .optional(),
  companyLogo: Yup.string()
    .trim()
    .test('http-url', 'Enter a valid http(s) URL', (v) => !v || isHttpUrl(v))
    .optional(),
  location: Yup.string()
    .trim()
    .min(2, 'Location is required')
    .required('Location is required'),
  isRemote: Yup.boolean().required(),
  jobType: Yup.string()
    .oneOf(['full-time', 'part-time', 'contract', 'internship'])
    .required('Job type is required'),
  category: Yup.string()
    .oneOf(['frontend', 'backend', 'fullstack', 'mobile', 'devops', 'ai-ml'])
    .required('Category is required'),
  experienceLevel: Yup.string()
    .oneOf(['junior', 'mid', 'senior', 'lead'])
    .required('Experience level is required'),
  salaryMin: Yup.number()
    .transform((value, original) => (original === '' || original === null ? undefined : value))
    .integer('Must be a whole number')
    .positive('Must be positive')
    .optional(),
  salaryMax: Yup.number()
    .transform((value, original) => (original === '' || original === null ? undefined : value))
    .integer('Must be a whole number')
    .positive('Must be positive')
    .test('gte-min', 'Max salary must be >= min salary', function (value) {
      const min = this.parent.salaryMin as number | undefined;
      if (value !== undefined && min !== undefined) {
        return value >= min;
      }
      return true;
    })
    .optional(),
  currency: Yup.string().trim().min(3).max(5).required('Currency is required'),
  description: Yup.string()
    .trim()
    .min(30, 'Description must be at least 30 characters')
    .max(10000)
    .required('Role description is required'),
  requirementsText: Yup.string()
    .trim()
    .test('has-req', 'Add at least one requirement', (val) => {
      if (!val) return false;
      return val.split('\n').some((line) => line.trim().length > 0);
    })
    .required('Requirements are required'),
  tagsText: Yup.string()
    .trim()
    .test('tags-range', 'Add 1 to 8 comma-separated tags', (val) => {
      if (!val) return false;
      const tags = val
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      return tags.length >= 1 && tags.length <= 8;
    })
    .required('Tech tags are required'),
  applyUrl: Yup.string()
    .trim()
    .test('http-url', 'Enter a valid http(s) URL', (v) => Boolean(v) && isHttpUrl(v))
    .required('Application URL is required'),
});
