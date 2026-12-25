import { useState, useEffect, useMemo, useCallback } from 'react';
import type { NotificationItem } from '../types';
import { APP_CONFIG } from '../config';
import { readStorage, writeStorage } from '../services';

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-aero-update',
    title: 'Engenharia Aeroespacial: abertura atualizada e módulo CAD',
    description:
      'O curso inicia-se com Hathaway e Guns N’ Roses; além disso, incorporou conferências da SpaceX, ESA e The Planetary Society e um módulo de desenho técnico em AutoCAD e Blender.',
    timeLabel: 'Hoje',
    kind: 'module',
    courseId: 'engenharia-aeroespacial-propulsao',
    lessonId: 'aero-1',
    read: false,
  },
  {
    id: 'notif-arq-cad-new',
    title: 'Novo curso: Arquitetura, Desenho Técnico e Modelagem 3D',
    description:
      'Reunimos aulas públicas em inglês dedicadas ao AutoCAD, à modelagem arquitetônica e ao desenho técnico em três dimensões.',
    timeLabel: 'Hoje',
    kind: 'module',
    courseId: 'arquitetura-desenho-tecnico-modelagem-3d',
    read: false,
  },
  {
    id: 'notif-arrodes-jp',
    title: 'Música com IA ampliada: repertório Arrodes JP',
    description:
      'O módulo bônus de Audiovisual passou a reunir as faixas autorais de Arrodes JP, ampliando as referências reais de criação musical com inteligência artificial.',
    timeLabel: 'Hoje',
    kind: 'module',
    courseId: 'audiovisual-voz-musica-ia',
    read: false,
  },
  {
    id: 'notif-sidney-onu',
    title: 'Relações Internacionais e Astropolítica expandidas',
    description:
      'Foram integradas aulas do Prof. Dr. Sidney Ferreira Leite, bem como conferências do Pentágono, da ONU (UNOOSA), da ESA e da The Planetary Society.',
    timeLabel: 'Ontem',
    kind: 'achievement',
    courseId: 'astropolitics-space-futurism',
    lessonId: 'astro-1',
    read: false,
  },
  {
    id: 'notif-rank-system',
    title: 'Sistema de 17 Patentes em operação',
    description:
      'Conclua aulas (+100 XP), finalize cursos completos (+500 XP) e registre comentários (+20 XP) para evoluir no Ranking do Diogo Silas.',
    timeLabel: 'Ontem',
    kind: 'ranking',
    read: true,
  },
];

export function useNotifications() {
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = readStorage<NotificationItem[]>(
      APP_CONFIG.notificationsStorageKey,
      INITIAL_NOTIFICATIONS
    );
    const freshById = new Map(INITIAL_NOTIFICATIONS.map((n) => [n.id, n]));
    return saved.map((item) => {
      const fresh = freshById.get(item.id);
      if (!fresh) return item;
      return { ...item, title: fresh.title, description: fresh.description };
    });
  });

  useEffect(() => {
    writeStorage(APP_CONFIG.notificationsStorageKey, notifications);
  }, [notifications]);

  const unreadCount = useMemo(
    () => notifications.filter((item) => !item.read).length,
    [notifications]
  );

  const addNotification = useCallback(
    (item: Omit<NotificationItem, 'id' | 'read' | 'timeLabel'>) => {
      const next: NotificationItem = {
        ...item,
        id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timeLabel: 'Agora',
        read: false,
      };
      setNotifications((prev) => [next, ...prev].slice(0, 25));
    },
    []
  );

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: true } : item))
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
  }, []);

  return {
    notifications,
    unreadCount,
    addNotification,
    markAsRead,
    markAllAsRead,
  };
}
