import dayjs from 'dayjs';
import 'dayjs/locale/es';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);
dayjs.locale('es');

export function formatLastActivity(dateString) {
    if (!dateString) return 'Sin actividad reciente';
    return dayjs(dateString).fromNow();
}