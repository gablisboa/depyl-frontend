export const managerMenuItems = [
  {
    id: 'home',
    label: 'Início',
    description: 'Acesso rápido às áreas do gestor.',
    icon: 'pi pi-home',
    to: '/',
  },
  {
    id: 'production',
    label: 'Produção',
    description: 'Acompanhe ciclos e importações recentes.',
    icon: 'pi pi-chart-line',
    to: '/manager/production',
  },
  {
    id: 'goals',
    label: 'Metas',
    description: 'Monitore metas individuais e resultados.',
    icon: 'pi pi-star',
    to: '/manager/goals',
  },
  {
    id: 'collaborators',
    label: 'Colaboradores',
    description: 'Veja a equipe ativa e seus indicadores.',
    icon: 'pi pi-users',
    to: '/manager/collaborators',
  },
  {
    id: 'roles',
    label: 'Cargos',
    description: 'Defina faixas e regras por cargo.',
    icon: 'pi pi-briefcase',
    to: '/manager/roles',
  },
  {
    id: 'stores',
    label: 'Lojas',
    description: 'Gerencie metas e regras por loja.',
    icon: 'pi pi-shop',
    to: '/manager/stores',
  },
]
