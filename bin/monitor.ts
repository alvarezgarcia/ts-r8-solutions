import { CreateCPU, OpCode } from "../src";
import { Prompt } from "./utils";

const main = async () => {
  const cpu = CreateCPU();
  const program = new Uint8Array([
    OpCode.INC_A,
    OpCode.JMP, 0, 0,
  ]);
  cpu.loadProgram(program);

  console.log('  PC  A');
  const pr = Prompt(cpu);

  while (true) {
    await pr.waitInput();
    cpu.step();
  }
};

main();
