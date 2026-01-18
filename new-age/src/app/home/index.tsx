import { Button } from '@/components/button';
import { Input } from '@/components/input';
import { Title } from '@/components/title';
import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';

function calculateCompoundInterestWithContributions(
  principal: number,
  monthlyContribution: number,
  annualRate: number,
  years: number,
  compoundingFrequency: number = 12
): number {
  const r = annualRate / 100; // convert % to decimal
  const n = compoundingFrequency;
  const t = years;
  const principalFV = principal * Math.pow(1 + r / n, n * t);
  const contributionFV = monthlyContribution * ((Math.pow(1 + r / n, n * t) - 1) / (r / n));
  return principalFV + contributionFV;
}

export default function Home() {
  const [initialInvestment, setInitialInvestment] = useState('');
  const [monthlyInvestment, setMonthlyInvestment] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('');
  const [result, setResult] = useState('');

  const calculate = () => {
    const p = parseFloat(initialInvestment);
    const pm = parseFloat(monthlyInvestment);
    const r = parseFloat(rate);
    const y = parseFloat(years);
    if (isNaN(p) || isNaN(pm) || isNaN(r) || isNaN(y)) {
      setResult('Entrada inválida');
      return;
    }
    const res = calculateCompoundInterestWithContributions(p, pm, r, y);
    setResult(`Total: R$ ${res.toFixed(2)}`);
  };

  return (
    <SafeAreaView style={styles.screen}>
        <ScrollView contentContainerStyle={styles.container}>
          <View>
              <Title title="Compound Interest" />
          </View>
          <Input
            placeholder='Initial Investment'
            keyboardType='numeric'
            value={initialInvestment}
            onChangeText={setInitialInvestment}
          />
          <Input
            placeholder='Monthly Investment'
            keyboardType='numeric'
            value={monthlyInvestment}
            onChangeText={setMonthlyInvestment}
          />
          <Input
            placeholder='Annual Interest Rate %'
            keyboardType='numeric'
            value={rate}
            onChangeText={setRate}
          />
          <Input
            placeholder='Years'
            keyboardType='numeric'
            value={years}
            onChangeText={setYears}
          />
          <Button title="Calculate" onPress={calculate}/>
          <Text style={{ marginTop: 20, fontSize: 18, color: '#fff' }}>{result}</Text>
      </ScrollView>
    </SafeAreaView>
    );
}
