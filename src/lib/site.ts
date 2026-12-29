const branch = import.meta.env.WORKERS_CI_BRANCH;
export const production = import.meta.env.SITE_ENV === 'production' && (!branch || branch === 'main');
export const origin = 'https://it.stu345.com';
