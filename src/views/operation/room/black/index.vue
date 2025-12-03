<script setup lang="ts">
import { getBlack } from "./utils/hook";
import { hasPerms } from "@/utils/auth";
import { PureTableBar } from "@/components/RePureTableBar";
import { onMounted, ref } from "vue";
import PureTable from "@pureadmin/table";

const tableRef = ref();
const {
  form,
  loading,
  dataList,
  columns,
  pagination,
  onSearch,
  removeBlack,
  handleCurrentChange,
  handleSizeChange
} = getBlack();

const props = withDefaults(
  defineProps<{
    room_id?: number;
  }>(),
  {
    room_id: 0
  }
);

form.room_id = props.room_id;

onMounted(async () => {
  onSearch();
});

function onFullscreen() {
  // 重置表格高度
  tableRef.value.setAdaptive();
}
</script>

<template>
  <div class="main">
    <PureTableBar
      :columns="columns"
      :isExpandAll="false"
      :tableRef="tableRef?.getTableRef()"
      @refresh="onSearch"
      @fullscreen="onFullscreen"
    >
      <template v-slot="{ size, dynamicColumns }">
        <pure-table
          ref="tableRef"
          adaptive
          :adaptiveConfig="{ offsetBottom: 45 }"
          align-whole="center"
          row-key="id"
          showOverflowTooltip
          table-layout="auto"
          :loading="loading"
          :size="size"
          :data="dataList"
          :columns="dynamicColumns"
          :header-cell-style="{
            background: 'var(--el-fill-color-light)',
            color: 'var(--el-text-color-primary)'
          }"
          :pagination="{ ...pagination, size }"
          @page-size-change="handleSizeChange"
          @page-current-change="handleCurrentChange"
        >
          <template #operation="{ row }">
            <el-popconfirm
              v-if="hasPerms('room:unblack:btn')"
              :title="`是否确认解除${row.nickname}的踢出`"
              @confirm="removeBlack(row)"
            >
              <template #reference>
                <el-button
                  class="reset-margin"
                  link
                  type="primary"
                  :size="size"
                >
                  解除踢出
                </el-button>
              </template>
            </el-popconfirm>
          </template>
        </pure-table>
      </template>
    </PureTableBar>
  </div>
</template>

<style scoped lang="scss"></style>
