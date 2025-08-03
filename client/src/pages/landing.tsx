import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { TrendingUp, Shield, Globe, BarChart3, Users, PieChart, DollarSign, Smartphone, Lock, Zap } from "lucide-react";
import imagePath from "@assets/image_1753873361044.png";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-700">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <BarChart3 className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">BSE Trading Platform</h1>
          </div>
          <Button onClick={handleLogin} size="lg">
            Get Started
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-3xl" />
        <div className="relative z-10">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-700 dark:text-blue-300 text-sm font-medium mb-6">
            🇧🇼 Built for Botswana • Licensed BSE Brokers
          </div>
          <h2 className="text-6xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
            Trade on the <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Botswana Stock Exchange</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
            Your professional MetaTrader-style platform for BSE trading. Connect with registered brokers like Stockbrokers Botswana, Imara Capital, and Motswedi Securities. Trade digitally without visiting offices.
          </p>
          
          {/* Demo Preview */}
          <div className="mb-8">
            <img 
              src={imagePath} 
              alt="BSE Trading Platform Interface" 
              className="mx-auto rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 max-w-2xl w-full"
            />
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button onClick={handleLogin} size="lg" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-lg px-8 py-4 rounded-xl shadow-lg">
              <Users className="mr-2 h-5 w-5" />
              Start Trading Now
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-4 rounded-xl border-2">
              <BarChart3 className="mr-2 h-5 w-5" />
              View Demo
            </Button>
          </div>
          
          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center">
              <Shield className="h-4 w-4 mr-2 text-green-600" />
              Licensed BSE Brokers
            </div>
            <div className="flex items-center">
              <Lock className="h-4 w-4 mr-2 text-green-600" />
              Bank-Grade Security
            </div>
            <div className="flex items-center">
              <Zap className="h-4 w-4 mr-2 text-green-600" />
              Real-Time Data
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20 bg-white/50 dark:bg-gray-800/50 rounded-3xl my-16">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Professional Trading Features
          </h3>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Everything you need to trade on the Botswana Stock Exchange
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card className="text-center hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-300 dark:hover:border-blue-600">
            <CardHeader>
              <div className="bg-blue-100 dark:bg-blue-900/30 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-10 w-10 text-blue-600" />
              </div>
              <CardTitle className="text-xl">Real-Time Trading</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Live BSE market data with professional charts, real-time price updates, and technical indicators
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-xl transition-all duration-300 border-2 hover:border-green-300 dark:hover:border-green-600">
            <CardHeader>
              <div className="bg-green-100 dark:bg-green-900/30 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-10 w-10 text-green-600" />
              </div>
              <CardTitle className="text-xl">Licensed & Secure</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Connected to all 3 licensed BSE brokers: Stockbrokers Botswana, Imara Capital, Motswedi Securities
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-xl transition-all duration-300 border-2 hover:border-purple-300 dark:hover:border-purple-600">
            <CardHeader>
              <div className="bg-purple-100 dark:bg-purple-900/30 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Globe className="h-10 w-10 text-purple-600" />
              </div>
              <CardTitle className="text-xl">Local Companies</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Trade in BWP with leading Botswana companies: Letshego, ABSA, Chobe Holdings, FNB, and more
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-xl transition-all duration-300 border-2 hover:border-orange-300 dark:hover:border-orange-600">
            <CardHeader>
              <div className="bg-orange-100 dark:bg-orange-900/30 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <PieChart className="h-10 w-10 text-orange-600" />
              </div>
              <CardTitle className="text-xl">Portfolio Management</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Complete portfolio tracking with P&L analysis, performance metrics, and risk management tools
              </CardDescription>
            </CardContent>
          </Card>
        </div>
        
        {/* Additional Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          <div className="text-center">
            <DollarSign className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <h4 className="font-semibold text-gray-900 dark:text-white">Low Fees</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Starting from BWP 2.25 commission</p>
          </div>
          <div className="text-center">
            <Smartphone className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <h4 className="font-semibold text-gray-900 dark:text-white">Mobile Ready</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Trade from anywhere, anytime</p>
          </div>
          <div className="text-center">
            <BarChart3 className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <h4 className="font-semibold text-gray-900 dark:text-white">Advanced Charts</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Professional trading tools</p>
          </div>
          <div className="text-center">
            <Users className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <h4 className="font-semibold text-gray-900 dark:text-white">Expert Support</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Local trading assistance</p>
          </div>
        </div>
      </section>

      {/* Market Stats */}
      <section className="py-20 bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-3xl my-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Live BSE Market Data
            </h3>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Real-time insights into Botswana's stock market
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
              <CardContent className="p-6">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-2">BWP 654B</div>
                <div className="text-gray-600 dark:text-gray-300 font-medium">Market Cap</div>
                <div className="text-sm text-green-600 mt-1">↗ +2.4% this year</div>
              </CardContent>
            </Card>
            
            <Card className="text-center bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
              <CardContent className="p-6">
                <div className="text-4xl font-bold bg-gradient-to-r from-green-600 to-green-700 bg-clip-text text-transparent mb-2">30+</div>
                <div className="text-gray-600 dark:text-gray-300 font-medium">Listed Companies</div>
                <div className="text-sm text-blue-600 mt-1">Local & Foreign</div>
              </CardContent>
            </Card>
            
            <Card className="text-center bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
              <CardContent className="p-6">
                <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-purple-700 bg-clip-text text-transparent mb-2">3</div>
                <div className="text-gray-600 dark:text-gray-300 font-medium">Licensed Brokers</div>
                <div className="text-sm text-purple-600 mt-1">All Integrated</div>
              </CardContent>
            </Card>
            
            <Card className="text-center bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
              <CardContent className="p-6">
                <div className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-2">+3.77%</div>
                <div className="text-gray-600 dark:text-gray-300 font-medium">BSE DCI YTD</div>
                <div className="text-sm text-green-600 mt-1">10,428.27 points</div>
              </CardContent>
            </Card>
          </div>
          
          {/* Trading Hours & Status */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center px-6 py-3 bg-green-100 dark:bg-green-900/30 rounded-full">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse mr-3"></div>
              <span className="text-green-700 dark:text-green-300 font-medium">BSE Market Open</span>
              <span className="ml-3 text-gray-600 dark:text-gray-400">Trading: 10:00 - 14:00 CAT</span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Trusted by Botswana Investors
          </h3>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            See what our users say about trading on the BSE
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">T</div>
                <div className="ml-3">
                  <div className="font-semibold text-gray-900 dark:text-white">Tshepo M.</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Individual Investor</div>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300">
                "Finally, I can trade BSE stocks from home! The platform is easy to use and connects me to all licensed brokers."
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">K</div>
                <div className="ml-3">
                  <div className="font-semibold text-gray-900 dark:text-white">Kabo S.</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Portfolio Manager</div>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300">
                "The real-time charts and portfolio tracking help me manage client investments more effectively on the BSE."
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">M</div>
                <div className="ml-3">
                  <div className="font-semibold text-gray-900 dark:text-white">Mpho K.</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Young Investor</div>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300">
                "As a young Motswana, this platform makes it so much easier to start investing in our local companies."
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
      
      {/* Final CTA */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white">
          <h3 className="text-4xl font-bold mb-6">
            Ready to Start Trading?
          </h3>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of Batswana investors building wealth through the BSE. Start your trading journey today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={handleLogin} 
              size="lg" 
              className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4 rounded-xl font-semibold"
            >
              Create Your Account - Free
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-4 rounded-xl"
            >
              Schedule Demo Call
            </Button>
          </div>
          
          <div className="mt-8 text-sm opacity-75">
            🇧🇼 Made for Botswana • 🏦 All BSE Brokers • 🔒 Bank-Grade Security
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2025 BSE Trading Platform. Built for Botswana investors.</p>
        </div>
      </footer>
    </div>
  );
}
