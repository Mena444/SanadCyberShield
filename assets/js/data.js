const getReports = () => JSON.parse(localStorage.getItem('reports')) || [];
const findReport = id => getReports().find(r => r.id === id);
const updateReport = (id, change) => {
    const list = getReports();
    change(list.find(r => r.id === id));
    localStorage.setItem('reports', JSON.stringify(list));
};
const labels = { sent: 'تم التوصيل', review: 'قيد المراجعة', done: 'تم الحل' };
const levels = { critical: 'حرجة', medium: 'متوسطة', low: 'منخفضة' };