import { Button, Flex, Heading, useDisclosure } from "@chakra-ui/react";
import Summary from "../summary";
import ExpenseView from "../expense-view";
import { useContext, useEffect } from "react";
import { GlobalContext } from "../../context";

export default function Main() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    totalExpence,
    setTotalExpence,
    totalIncome,
    setTotalIncome,
    allTransaction,
  } = useContext(GlobalContext);

  useEffect(() => {
    let amount = 0;
    let expence = 0;

    allTransaction.forEach((item) => {
      item.type === "income"
        ? (amount = amount + parseFloat(item.amount))
        : (expence = expence + parseFloat(item.amount));
    });
    setTotalExpence(expence);
    setTotalIncome(amount);
  }, [allTransaction]);
console.log(allTransaction)
  return (
    <Flex textAlign={"center"} flexDirection={"column"} pr={"5"} pl={"5"}>
      <Flex alignItems={"center"} justifyContent={"space-between"} mt={"12"}>
        <Heading
          color={"blue.400"}
          display={["none", "block", "block", "block", "block"]}
        >
          Expense Tracker
        </Heading>
        <Flex alignItems={"center"}>
          <Button onClick={onOpen} bg={"blue.300"} color={"black"} ml={"4"}>
            Add New Transaction
          </Button>
        </Flex>
      </Flex>
      <Summary totalIncome={totalIncome} totalExpence={totalExpence} isOpen={isOpen} onClose={onClose} />

      <Flex
        w="full"
        alignItems={"flex-start"}
        justifyContent={"space-evenly"}
        flexDirection={["column", "column", "column", "row", "row"]}
      >
        <ExpenseView data={allTransaction.filter((item) => item.type === 'income')} type={'income'}/>
        <ExpenseView data={allTransaction.filter((item) => item.type === 'expense')} type={'expence'}/>

      </Flex>
    </Flex>
  );
}
