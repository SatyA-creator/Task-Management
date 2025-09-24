import { RegisterForm } from '@/components/auth/RegisterForm';
import { CheckSquare } from 'lucide-react';

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <CheckSquare className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-gray-900">TaskFlow</h1>
          </div>
          <p className="text-gray-600">Join thousands of productive teams</p>
        </div>
        <RegisterForm />
      </div>
    </div>
  );
}