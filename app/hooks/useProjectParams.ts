// hooks/use-project-params.ts
import { useParams } from 'next/navigation';

export function useProjectParams() {
  const params = useParams();
  const id = params?.id;

  if (typeof id !== 'string') {
    throw new Error("Project ID is missing or invalid in the URL");
  }
  
  return id ;
}