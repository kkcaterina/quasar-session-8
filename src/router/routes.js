const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', name: 'home', component: () => import('@/pages/IndexPage.vue') },
      { path: 'about', name: 'about', component: () => import('@/pages/AboutPage.vue') },
      { path: 'students', name: 'students',
        component: () => import('@/pages/StudentsPage.vue') },
      { path: 'students/:id', name: 'student',
        component: () => import('@/pages/StudentPage.vue') },
    ]
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue')
  }
]

export default routes
