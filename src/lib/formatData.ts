export default function formatDate(iso: string) {
    try {
        const d = new Date(iso)
        return d.toLocaleDateString('fa-IR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        })
    } catch {
        return iso
    }
}