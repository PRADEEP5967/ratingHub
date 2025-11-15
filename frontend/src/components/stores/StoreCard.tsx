import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { type Store } from '@/api/storeApi';

interface StoreCardProps {
  store: Store;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function StoreCard({ store, onEdit, onDelete }: StoreCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{store.name}</CardTitle>
        <CardDescription>{store.address}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {store.email && (
            <div className="text-sm text-gray-600">
              <span className="font-medium">Email:</span> {store.email}
            </div>
          )}
          <div className="flex items-center justify-between">
            <span>Rating: {store.averageRating ? store.averageRating.toFixed(1) : 'N/A'}</span>
            <div className="space-x-2">
              {onEdit && (
                <Button variant="outline" size="sm" onClick={onEdit}>
                  Edit
                </Button>
              )}
              {onDelete && (
                <Button variant="destructive" size="sm" onClick={onDelete}>
                  Delete
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}