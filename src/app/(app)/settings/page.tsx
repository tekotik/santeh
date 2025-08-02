import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
    return (
        <div className="flex flex-col w-full">
            <h1 className="text-2xl font-semibold mb-6">Настройки</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Настройки приложения</CardTitle>
                    <CardDescription>Управляйте настройками вашего приложения здесь.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-center h-48 border-2 border-dashed rounded-lg">
                        <p className="text-muted-foreground">Содержимое настроек скоро появится.</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
