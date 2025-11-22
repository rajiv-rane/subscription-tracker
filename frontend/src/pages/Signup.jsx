import Layout from '../components/layout/Layout';
import SignupForm from '../components/auth/SignupForm';

const Signup = () => {
  return (
    <Layout>
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center">
        <div className="w-full max-w-md">
          <SignupForm />
        </div>
      </div>
    </Layout>
  );
};

export default Signup;

